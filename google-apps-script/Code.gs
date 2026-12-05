/**
 * TS 화성교통안전체험교육센터 — 차세대 위험예측훈련 시스템 (HPT v2.0)
 * Google Apps Script 양방향 백엔드 (Code.gs)
 *
 * [제공 기능]
 * 1. 무행정 기수 자동 생성 및 누적 저장 (POST action=submitResult)
 *    - 교육생이 QR 스캔 후 입력한 차종·기수·번호 데이터를 바탕으로
 *      자동으로 기수 키(예: `2026년 버스 48기`)를 분류하여 저장합니다.
 *    - 사람이 바로 읽기 좋은 리포트 시트(`전체응답_리포트`)와 관리자 웹앱 동기화용 원본 DB 시트(`_RAW_DB`)를 자동 관리합니다.
 * 2. 관리자 대시보드 실시간 통합 조회 (GET action=listResults)
 * 3. 문항 변경 및 훈련 설정 원격 배포 (POST action=saveConfig / GET action=getConfig)
 * 4. 오타·테스트 기록 원격 삭제 (POST action=deleteRecord)
 * 5. 교실 40~50명 동시 제출 충돌 방지 (LockService 적용)
 */

var SHEET_REPORT = '전체응답_리포트';
var SHEET_COHORT_SUMMARY = '기수별_자동집계';
var SHEET_RAW = '_RAW_DB';
var SHEET_CONFIG = '_CONFIG_DB';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🚦 화성센터 위험예측훈련 관리')
    .addItem('초기 시트 세팅 (setupSheets)', 'setupSheets')
    .addItem('기수별 요약표 새로고침', 'rebuildCohortSummary')
    .addToUi();
}

/**
 * 최초 1회 실행하여 시트 구조와 서식을 자동 생성합니다.
 */
function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureReportSheet_(ss);
  ensureRawSheet_(ss);
  ensureConfigSheet_(ss);
  rebuildCohortSummary();

  ['시트1', 'Sheet1'].forEach(function (name) {
    var s = ss.getSheetByName(name);
    if (s && s.getLastRow() === 0 && ss.getSheets().length > 1) {
      ss.deleteSheet(s);
    }
  });
}

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    var action = params.action || 'ping';
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'ping') {
      var raw = ensureRawSheet_(ss);
      var count = Math.max(0, raw.getLastRow() - 1);
      return jsonOut_({
        ok: true,
        spreadsheetTitle: ss.getName(),
        totalRecords: count,
        serverTime: Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss')
      });
    }

    if (action === 'listResults') {
      var rawSheet = ensureRawSheet_(ss);
      var lastRow = rawSheet.getLastRow();
      var records = [];
      if (lastRow >= 2) {
        var vals = rawSheet.getRange(2, 1, lastRow - 1, 5).getValues();
        for (var i = 0; i < vals.length; i++) {
          var jsonStr = vals[i][4];
          if (jsonStr) {
            try {
              records.push(JSON.parse(jsonStr));
            } catch (err) {}
          }
        }
      }
      return jsonOut_({ ok: true, count: records.length, records: records });
    }

    if (action === 'getConfig') {
      var cfgSheet = ensureConfigSheet_(ss);
      var bankJson = cfgSheet.getRange('B2').getValue();
      var setJson = cfgSheet.getRange('B3').getValue();
      return jsonOut_({
        ok: true,
        questionBank: bankJson ? JSON.parse(bankJson) : null,
        settings: setJson ? JSON.parse(setJson) : null,
        updatedAt: cfgSheet.getRange('B4').getValue() || null
      });
    }

    if (action === 'getStudentPre') {
      var rawSh = ensureRawSheet_(ss);
      var lr = rawSh.getLastRow();
      var foundPre = null;
      if (lr >= 2) {
        var rVals = rawSh.getRange(2, 3, lr - 1, 3).getValues();
        for (var idx = rVals.length - 1; idx >= 0; idx--) {
          if (String(rVals[idx][0]) === String(params.cohortKey || '') && String(rVals[idx][1]) === String(params.studentNo || '')) {
            try {
              var parsed = JSON.parse(rVals[idx][2]);
              if (parsed && parsed.phase === 'pre') {
                foundPre = parsed;
                break;
              }
            } catch (ignore) {}
          }
        }
      }
      return jsonOut_({ ok: true, preRecord: foundPre });
    }

    return jsonOut_({ ok: false, error: '알 수 없는 action: ' + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var body = {};
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    var action = body.action || 'submitResult';
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'submitResult') {
      var saved = saveTrainingRecord_(ss, body);
      return jsonOut_(saved);
    }

    if (action === 'saveConfig') {
      var cfgSheet = ensureConfigSheet_(ss);
      if (body.questionBank) {
        cfgSheet.getRange('B2').setValue(JSON.stringify(body.questionBank));
      }
      if (body.settings) {
        cfgSheet.getRange('B3').setValue(JSON.stringify(body.settings));
      }
      var nowStr = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
      cfgSheet.getRange('B4').setValue(nowStr);
      return jsonOut_({ ok: true, updatedAt: nowStr });
    }

    if (action === 'deleteRecord') {
      var deleted = deleteBySubmissionId_(ss, body.submissionId);
      return jsonOut_({ ok: true, deleted: deleted });
    }

    return jsonOut_({ ok: false, error: '지원하지 않는 POST action: ' + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function saveTrainingRecord_(ss, rec) {
  var rawSheet = ensureRawSheet_(ss);
  var reportSheet = ensureReportSheet_(ss);
  var subId = String(rec.submissionId || ('HPT-' + Date.now()));

  // 중복 제출 방지 확인
  var lastRaw = rawSheet.getLastRow();
  if (lastRaw >= 2) {
    var ids = rawSheet.getRange(2, 1, lastRaw - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === subId) {
        return { ok: true, duplicate: true, sheet: SHEET_REPORT, row: i + 2 };
      }
    }
  }

  var nowKst = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
  var cleanCopy = JSON.parse(JSON.stringify(rec));
  delete cleanCopy.action;

  rawSheet.appendRow([
    subId,
    nowKst,
    cleanCopy.cohortKey || '',
    String(cleanCopy.studentNo || ''),
    JSON.stringify(cleanCopy)
  ]);

  var sum = cleanCopy.summary || {};
  var zs = sum.zoneStats || {};
  function zRate(z) {
    var s = zs[z];
    return (s && s.total) ? Math.round((s.hits / s.total) * 100) + '%' : '-';
  }
  function zSec(z) {
    var s = zs[z];
    return (s && s.hits) ? (s.sumMs / s.hits / 1000).toFixed(2) + '초' : '-';
  }

  var nextNo = Math.max(1, reportSheet.getLastRow() - 1);
  var stuCode = (cleanCopy.year || '') + ' - ' + (cleanCopy.cohortNo ?? '') + ' - ' + (cleanCopy.studentNo || '');
  var rowValues = [
    nextNo,
    nowKst,
    cleanCopy.eduDate || nowKst.slice(0, 10),
    stuCode,
    cleanCopy.cohortLabel || '',
    cleanCopy.vehicleId || '',
    Number(cleanCopy.cohortNo || 0),
    Number(cleanCopy.studentNo || 0),
    cleanCopy.ageGroup || '',
    cleanCopy.phase === 'post' ? '교육후' : '교육전',
    Number(sum.totalScore || 0),
    sum.style ? sum.style.label : '',
    sum.reactionHitCount + '/5',
    sum.avgReactionMs ? Number((sum.avgReactionMs / 1000).toFixed(2)) : '',
    Number(sum.totalEarlyClicks || 0),
    (sum.hotspotHitCount || 0) + '/' + (sum.hotspotTotalCount || 0),
    Number(sum.totalFalseClicks || 0),
    zRate('front') + ' (' + zSec('front') + ')',
    zRate('right_blind') + ' (' + zSec('right_blind') + ')',
    zRate('left_blind') + ' (' + zSec('left_blind') + ')',
    zRate('mirror') + ' (' + zSec('mirror') + ')',
    subId
  ];
  reportSheet.appendRow(rowValues);

  rebuildCohortSummary();
  return { ok: true, sheet: SHEET_REPORT, row: reportSheet.getLastRow() };
}

function deleteBySubmissionId_(ss, subId) {
  if (!subId) return 0;
  var count = 0;
  var raw = ensureRawSheet_(ss);
  for (var r = raw.getLastRow(); r >= 2; r--) {
    if (String(raw.getRange(r, 1).getValue()) === String(subId)) {
      raw.deleteRow(r);
      count++;
    }
  }
  var rep = ensureReportSheet_(ss);
  for (var p = rep.getLastRow(); p >= 3; p--) {
    if (String(rep.getRange(p, 22).getValue()) === String(subId)) {
      rep.deleteRow(p);
    }
  }
  rebuildCohortSummary();
  return count;
}

function rebuildCohortSummary() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_COHORT_SUMMARY);
  if (!sh) sh = ss.insertSheet(SHEET_COHORT_SUMMARY, 0);
  sh.clear();

  sh.getRange('A1:I1').merge()
    .setValue('📊 TS 화성교통안전체험교육센터 — 위험예측훈련 기수별 자동 집계 현황')
    .setBackground('#0f172a').setFontColor('#ffffff').setFontWeight('bold').setFontSize(13);

  var headers = ['자동집계 기수명', '차종', '교육전 인원', '교육후 인원', '교육전 평균점수', '교육후 평균점수', '점수 향상폭', '교육전 반응(초)', '교육후 반응(초)'];
  sh.getRange(2, 1, 1, headers.length).setValues([headers])
    .setBackground('#dbeafe').setFontWeight('bold').setHorizontalAlignment('center');

  var raw = ensureRawSheet_(ss);
  var lastRow = raw.getLastRow();
  if (lastRow < 2) return;

  var vals = raw.getRange(2, 5, lastRow - 1, 1).getValues();
  var groups = {};
  vals.forEach(function (row) {
    if (!row[0]) return;
    try {
      var rec = JSON.parse(row[0]);
      if (rec.isTestMode || String(rec.cohortNo) === '0') return;
      var k = rec.cohortKey || 'unknown';
      if (!groups[k]) {
        groups[k] = {
          label: rec.cohortLabel || k,
          vehicle: rec.vehicleId || '',
          preScores: [], postScores: [],
          preRt: [], postRt: []
        };
      }
      var g = groups[k];
      var sc = Number((rec.summary && rec.summary.totalScore) || 0);
      var rt = Number((rec.summary && rec.summary.avgReactionMs) || 0);
      if (rec.phase === 'post') {
        g.postScores.push(sc);
        if (rt) g.postRt.push(rt / 1000);
      } else {
        g.preScores.push(sc);
        if (rt) g.preRt.push(rt / 1000);
      }
    } catch (e) {}
  });

  function avg(arr, digits) {
    if (!arr.length) return '-';
    var s = arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
    return Number(s.toFixed(digits));
  }

  var out = Object.keys(groups).sort().map(function (k) {
    var g = groups[k];
    var preAvg = avg(g.preScores, 1);
    var postAvg = avg(g.postScores, 1);
    var diff = (typeof preAvg === 'number' && typeof postAvg === 'number')
      ? (postAvg - preAvg >= 0 ? '+' : '') + (postAvg - preAvg).toFixed(1) + '점'
      : '-';
    return [
      g.label, g.vehicle, g.preScores.length, g.postScores.length,
      preAvg, postAvg, diff, avg(g.preRt, 2), avg(g.postRt, 2)
    ];
  });

  if (out.length) {
    sh.getRange(3, 1, out.length, headers.length).setValues(out).setHorizontalAlignment('center');
  }
  sh.setFrozenRows(2);
}

function ensureReportSheet_(ss) {
  var sh = ss.getSheetByName(SHEET_REPORT);
  if (!sh) {
    sh = ss.insertSheet(SHEET_REPORT);
    sh.getRange('A1:V1').merge()
      .setValue('🚦 화성교통안전체험교육센터 위험예측훈련 전체 응답 리포트')
      .setBackground('#1e3a8a').setFontColor('#ffffff').setFontWeight('bold').setFontSize(12);
    var headers = [
      '순번', '제출일시', '교육일자', '식별코드(연도-기수-번호)', '기수명', '차종', '기수번호', '교육생번호', '연령대', '단계',
      '종합점수', '인지성향', '반응성공(1~5)', '평균반응(초)', '조기클릭',
      '위치정탐(6~10)', '오탐클릭', '전방(탐지/시간)', '우측사각(탐지/시간)',
      '좌측대향(탐지/시간)', '미러후방(탐지/시간)', '고유ID'
    ];
    sh.getRange(2, 1, 1, headers.length).setValues([headers])
      .setBackground('#f1f5f9').setFontWeight('bold').setHorizontalAlignment('center');
    sh.setFrozenRows(2);
  }
  return sh;
}

function ensureRawSheet_(ss) {
  var sh = ss.getSheetByName(SHEET_RAW);
  if (!sh) {
    sh = ss.insertSheet(SHEET_RAW);
    sh.getRange(1, 1, 1, 5).setValues([['submissionId', 'createdAt', 'cohortKey', 'studentNo', 'jsonPayload']])
      .setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function ensureConfigSheet_(ss) {
  var sh = ss.getSheetByName(SHEET_CONFIG);
  if (!sh) {
    sh = ss.insertSheet(SHEET_CONFIG);
    sh.getRange('A1:B4').setValues([
      ['항목', 'JSON 데이터'],
      ['questionBank', ''],
      ['settings', ''],
      ['updatedAt', '']
    ]);
  }
  return sh;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
