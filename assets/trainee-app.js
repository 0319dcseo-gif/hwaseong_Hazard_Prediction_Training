/**
 * 화성교통안전체험교육센터 교육생용 위험예측훈련 앱 컨트롤러 (TraineeApp)
 */
(function () {
  'use strict';

  var Sync = window.HazardSync;
  var Scene = window.SceneEngine;
  var cfg = Sync.getConfig();

  var state = {
    eduDate: Sync.getTodayIso(),
    year: new Date().getFullYear(),
    vehicleId: 'bus',
    phase: 'pre',
    cohortNo: '',
    studentNo: '',
    ageGroup: '50대',
    isTestMode: false,
    isPracticeMode: false,
    resumeRealPartAfterPractice: 0,
    questions: [],
    settings: Sync.getEffectiveSettings(),
    qIndex: 0,
    results: [],
    rafId: null,
    qStartPerf: 0,
    qElapsedSec: 0,
    qFinished: false,
    earlyClicks: 0,
    hotspotClicks: [],
    lastSavedRecord: null,
    hasConfirmedLandscape: false,
    pendingAfterRotate: null
  };

  var els = {};
  function $(id) { return document.getElementById(id); }

  function init() {
    els.screenEntry = $('screenEntry');
    els.screenGuide = $('screenGuide');
    els.screenQuiz = $('screenQuiz');
    els.screenPreComplete = $('screenPreComplete');
    els.screenResult = $('screenResult');
    els.vehicleGrid = $('vehicleGrid');
    els.eduDateInput = $('eduDateInput');
    els.cohortInput = $('cohortInput');
    els.studentNoInput = $('studentNoInput');
    els.entryErrorBox = $('entryErrorBox');
    els.presetBanner = $('presetBanner');
    els.duplicateBanner = $('duplicateBanner');
    els.canvas = $('sceneCanvas');

    if (els.eduDateInput) {
      els.eduDateInput.value = state.eduDate;
    }

    renderVehicleButtons();
    bindEntryEvents();
    applyUrlPresets();
    updateLiveIdPreview();

    // 원격 설정/문항 비동기 동기화 및 미전송 큐 플러시
    Sync.syncRemoteConfigAndQuestions().then(function () {
      state.settings = Sync.getEffectiveSettings();
      if (!state.settings.requireAgeGroup) {
        $('ageSelectBlock').style.display = 'none';
      }
    });
    Sync.flushPendingQueue();
  }

  function renderVehicleButtons() {
    var vehicles = cfg.VEHICLES || [];
    els.vehicleGrid.innerHTML = '';
    vehicles.forEach(function (v) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vehicle-btn' + (v.id === state.vehicleId ? ' active' : '');
      btn.setAttribute('data-vehicle', v.id);
      btn.innerHTML =
        '<div class="v-head"><span>' + v.icon + '</span><span>' + v.name + '</span></div>' +
        '<div class="v-desc">' + v.desc + '</div>';
      btn.addEventListener('click', function () {
        state.vehicleId = v.id;
        Array.prototype.forEach.call(els.vehicleGrid.querySelectorAll('.vehicle-btn'), function (b) {
          b.classList.toggle('active', b.getAttribute('data-vehicle') === v.id);
        });
        checkExistingSubmissionHint();
      });
      els.vehicleGrid.appendChild(btn);
    });
  }

  function applyUrlPresets() {
    var params = new URLSearchParams(window.location.search);
    var pVehicle = params.get('vehicle');
    var pCohort = Sync.normalizeNumberInput(params.get('cohort'));
    var pPhase = params.get('phase');
    var pDate = params.get('date');
    var pYear = Sync.normalizeNumberInput(params.get('year'));
    var pLock = params.get('lock') === '1';

    var applied = [];
    if (pDate && /^\d{4}-\d{2}-\d{2}$/.test(pDate)) {
      state.eduDate = pDate;
      state.year = parseInt(pDate.slice(0, 4), 10);
      if (els.eduDateInput) {
        els.eduDateInput.value = pDate;
        if (pLock) els.eduDateInput.readOnly = true;
      }
      applied.push(pDate);
    } else if (pYear && pYear.length === 4) {
      state.year = parseInt(pYear, 10);
    }
    if (pVehicle && ['bus', 'truck', 'taxi', 'general'].indexOf(pVehicle) >= 0) {
      state.vehicleId = pVehicle;
      renderVehicleButtons();
      applied.push(Sync.getVehicleMeta(pVehicle).name);
      if (pLock) $('vehicleSelectBlock').style.display = 'none';
    }
    if (pPhase === 'pre' || pPhase === 'post') {
      setPhase(pPhase);
      applied.push(pPhase === 'pre' ? '교육 전' : '교육 후');
      if (pLock) $('phaseSelectBlock').style.display = 'none';
    }
    if (pCohort) {
      state.cohortNo = pCohort;
      els.cohortInput.value = pCohort;
      applied.push(pCohort + '기');
      if (pLock) {
        els.cohortInput.readOnly = true;
        $('cohortFieldBox').style.opacity = '0.8';
      }
    }

    if (applied.length > 0) {
      els.presetBanner.style.display = 'flex';
      els.presetBanner.innerHTML =
        '<div>📌 <strong>강의실 QR 자동 입력 완료:</strong> [' + applied.join(' · ') + ']<br>' +
        '본인의 <strong>교육생 번호(출석번호)</strong>만 입력하고 바로 시작하세요!</div>';
      setTimeout(function () { els.studentNoInput.focus(); }, 150);
    }
  }

  function setPhase(phase) {
    state.phase = phase;
    Array.prototype.forEach.call(document.querySelectorAll('.phase-btn'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-phase') === phase);
    });
    checkExistingSubmissionHint();
  }

  function bindEntryEvents() {
    Array.prototype.forEach.call(document.querySelectorAll('.phase-btn'), function (btn) {
      btn.addEventListener('click', function () {
        setPhase(btn.getAttribute('data-phase'));
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll('#ageChips .chip-btn'), function (btn) {
      btn.addEventListener('click', function () {
        state.ageGroup = btn.getAttribute('data-age');
        Array.prototype.forEach.call(document.querySelectorAll('#ageChips .chip-btn'), function (b) {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    if (els.eduDateInput) {
      els.eduDateInput.addEventListener('change', function () {
        if (els.eduDateInput.value) {
          state.eduDate = els.eduDateInput.value;
          state.year = parseInt(state.eduDate.slice(0, 4), 10) || new Date().getFullYear();
        }
        checkExistingSubmissionHint();
        updateLiveIdPreview();
      });
    }

    els.cohortInput.addEventListener('input', function () {
      els.cohortInput.value = els.cohortInput.value.replace(/[^0-9]/g, '');
      checkExistingSubmissionHint();
      updateLiveIdPreview();
    });

    els.studentNoInput.addEventListener('input', function () {
      els.studentNoInput.value = els.studentNoInput.value.replace(/[^0-9]/g, '');
      checkExistingSubmissionHint();
      updateLiveIdPreview();
    });

    $('startTrainingBtn').addEventListener('click', function () {
      if (window.SoundFX) window.SoundFX.unlock();
      tryStartSession(false);
    });

    if ($('startPracticeBtn')) {
      $('startPracticeBtn').addEventListener('click', function () {
        if (window.SoundFX) window.SoundFX.unlock();
        startPracticeSession(0);
      });
    }

    if ($('guideTryExampleBtn')) {
      $('guideTryExampleBtn').addEventListener('click', function () {
        if (window.SoundFX) window.SoundFX.unlock();
        startPracticeSession(state.currentGuidePartNo || 1);
      });
    }

    if ($('exitPracticeBtn')) {
      $('exitPracticeBtn').addEventListener('click', function () {
        cancelLoop();
        state.isPracticeMode = false;
        showScreen('entry');
      });
    }

    if ($('guideBackBtn')) {
      $('guideBackBtn').addEventListener('click', function () {
        cancelLoop();
        state.isPracticeMode = false;
        showScreen('entry');
      });
    }

    if ($('quizBackBtn')) {
      $('quizBackBtn').addEventListener('click', function () {
        if (!state.isPracticeMode && state.qIndex > 0 && !state.qFinished) {
          if (!confirm('처음 화면으로 돌아가서 차종·정보를 다시 선택하시겠습니까?')) return;
        }
        cancelLoop();
        state.isPracticeMode = false;
        showScreen('entry');
      });
    }

    if ($('soundToggleBtn')) {
      var syncMuteLabel = function () {
        var m = window.SoundFX && window.SoundFX.isMuted();
        $('soundToggleBtn').textContent = m ? '🔇 효과음 OFF' : '🔊 효과음 ON';
      };
      syncMuteLabel();
      $('soundToggleBtn').addEventListener('click', function () {
        if (window.SoundFX) window.SoundFX.toggleMute();
        syncMuteLabel();
      });
    }

    if ($('replayCrashBtn')) {
      $('replayCrashBtn').addEventListener('click', function () {
        playDramaticCrashSequence(state.lastHitMap || {}, function () {
          redrawCurrentScene(true, state.lastHitMap || {});
        });
      });
    }

    $('guideConfirmBtn').addEventListener('click', function () {
      enterQuizWithAutoRotate(function () {
        startCurrentQuestion();
      });
    });

    if ($('rotateConfirmBtn')) {
      $('rotateConfirmBtn').addEventListener('click', function () {
        state.hasConfirmedLandscape = true;
        if ($('rotateGateOverlay')) $('rotateGateOverlay').style.display = 'none';
        var cb = state.pendingAfterRotate;
        state.pendingAfterRotate = null;
        if (typeof cb === 'function') cb();
      });
    }

    if ($('rotateBackBtn')) {
      $('rotateBackBtn').addEventListener('click', function () {
        state.pendingAfterRotate = null;
        if ($('rotateGateOverlay')) $('rotateGateOverlay').style.display = 'none';
        cancelLoop();
        state.isPracticeMode = false;
        showScreen('entry');
      });
    }

    // 실제 기기 회전/크기 변화 감지 시 가상 CSS 90도 회전 자동 동기화
    window.addEventListener('resize', syncCssLandscapeFallback);
    window.addEventListener('orientationchange', function () {
      setTimeout(syncCssLandscapeFallback, 120);
    });

    $('brakeReactionBtn').addEventListener('click', function () {
      handleReactionTrigger();
    });

    // 캔버스 터치: 1~5번은 브레이크 반응, 6~10번은 위험 위치 마킹
    els.canvas.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      var q = state.questions[state.qIndex];
      if (!q || state.qFinished) return;
      if (q.type === 'reaction') {
        handleReactionTrigger();
      } else {
        var rect = els.canvas.getBoundingClientRect();
        var rawX, rawY;
        if (document.body.classList.contains('force-css-landscape')) {
          // CSS +90° 시계방향 회전 상태 터치 좌표 정밀 역변환!
          rawX = (ev.clientY - rect.top) / rect.height;
          rawY = 1 - (ev.clientX - rect.left) / rect.width;
        } else {
          rawX = (ev.clientX - rect.left) / rect.width;
          rawY = (ev.clientY - rect.top) / rect.height;
        }
        var nx = Math.max(0.01, Math.min(0.99, rawX));
        var ny = Math.max(0.01, Math.min(0.99, rawY));
        handleHotspotTap(nx, ny);
      }
    });

    $('undoSpotBtn').addEventListener('click', function () {
      if (state.qFinished || !state.hotspotClicks.length) return;
      state.hotspotClicks.pop();
      updateHotspotQuotaUI();
      redrawCurrentScene();
    });

    $('submitSpotsBtn').addEventListener('click', function () {
      if (state.qFinished) return;
      finishHotspotQuestion(false);
    });

    $('nextQuestionBtn').addEventListener('click', function () {
      advanceNextStep();
    });

    $('preRetryUploadBtn').addEventListener('click', function () {
      if (!state.lastSavedRecord) return;
      var btn = $('preRetryUploadBtn');
      btn.disabled = true;
      btn.textContent = '전송 중...';
      Sync.submitTrainingRecord(state.lastSavedRecord).then(function (res) {
        btn.disabled = false;
        btn.textContent = '🔄 서버 재전송하기';
        updateSyncBanner(res);
      });
    });

    $('preDoneHomeBtn').addEventListener('click', function () {
      els.studentNoInput.value = '';
      els.duplicateBanner.style.display = 'none';
      showScreen('entry');
    });

    $('retryUploadBtn').addEventListener('click', function () {
      if (!state.lastSavedRecord) return;
      var btn = $('retryUploadBtn');
      btn.disabled = true;
      btn.textContent = '전송 중...';
      Sync.submitTrainingRecord(state.lastSavedRecord).then(function (res) {
        btn.disabled = false;
        btn.textContent = '🔄 서버 재전송하기';
        updateSyncBanner(res);
      });
    });

    $('resetHomeBtn').addEventListener('click', function () {
      els.studentNoInput.value = '';
      els.duplicateBanner.style.display = 'none';
      showScreen('entry');
    });

    window.addEventListener('beforeunload', function (e) {
      if (els.screenQuiz && els.screenQuiz.style.display === 'block' && !state.qFinished) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  }

  function findExistingLocalRecord(cohortKey, studentNo, phase) {
    var list = Sync.getLocalRecords();
    for (var i = list.length - 1; i >= 0; i--) {
      var r = list[i];
      if (r.cohortKey === cohortKey && String(r.studentNo) === String(studentNo) && r.phase === phase && !r.isDemoData) {
        return r;
      }
    }
    return null;
  }

  function updateLiveIdPreview() {
    var cNo = Sync.normalizeNumberInput(els.cohortInput.value);
    var sNo = Sync.normalizeNumberInput(els.studentNoInput.value);
    var vMeta = Sync.getVehicleMeta(state.vehicleId);
    var previewEl = $('liveStudentIdPreview');
    var testEl = $('testModeBanner');

    var dispCohort = cNo !== '' ? cNo : '__';
    var dispStu = sNo !== '' ? sNo : '__';
    if (previewEl) {
      previewEl.innerHTML =
        '<div>🏷️ <strong>등록 구분 코드 (연도 - 교육기수 - 교육생번호):</strong> ' +
        '<strong style="color:#1d4ed8;font-size:15px;">' + state.year + ' - ' + dispCohort + ' - ' + dispStu + '</strong> ' +
        '<span style="color:#475569;">(' + vMeta.icon + ' ' + vMeta.shortName + ' · 교육일 ' + state.eduDate + ')</span></div>';
    }

    if (testEl) {
      if (cNo === '0') {
        testEl.style.display = 'flex';
        testEl.innerHTML =
          '<div>🧪 <strong>0번 기수 [테스트 모드] 선택됨:</strong> 정규 기수 통계에서 자동 제외되며, [교육 전] 단계로 진행하더라도 문항별 피드백과 최종 그래픽 분석 레포트가 즉시 표시됩니다.</div>';
      } else {
        testEl.style.display = 'none';
      }
    }
  }

  function checkExistingSubmissionHint() {
    els.entryErrorBox.style.display = 'none';
    updateLiveIdPreview();
    var cNo = Sync.normalizeNumberInput(els.cohortInput.value);
    var sNo = Sync.normalizeNumberInput(els.studentNoInput.value);
    if (cNo === '' || cNo === '0' || !sNo) {
      els.duplicateBanner.style.display = 'none';
      return;
    }
    var cKey = Sync.buildCohortKey(state.year, state.vehicleId, cNo);
    var dup = findExistingLocalRecord(cKey, sNo, state.phase);
    if (dup) {
      var phaseName = state.phase === 'pre' ? '교육 전' : '교육 후';
      els.duplicateBanner.style.display = 'block';
      els.duplicateBanner.innerHTML =
        '⚠️ <strong>' + dup.cohortLabel + ' ' + sNo + '번</strong> 교육생의 <strong>[' + phaseName + ']</strong> 제출 기록이 이미 있습니다. ' +
        (state.phase === 'pre'
          ? '모든 교육이 끝난 뒤에는 위에서 <strong>[교육 후]</strong> 버튼을 선택해 진행해 주세요.'
          : '다시 진행하면 최신 기록으로 업데이트됩니다.');
    } else {
      els.duplicateBanner.style.display = 'none';
    }
  }

  function tryStartSession(skipRangeWarn) {
    if (els.eduDateInput && els.eduDateInput.value) {
      state.eduDate = els.eduDateInput.value;
      state.year = parseInt(state.eduDate.slice(0, 4), 10) || new Date().getFullYear();
    }
    var cNo = Sync.normalizeNumberInput(els.cohortInput.value);
    var sNo = Sync.normalizeNumberInput(els.studentNoInput.value);

    if (cNo === '') {
      showEntryError('교육 기수를 숫자로 입력해 주세요. (예: 48, 테스트는 0)');
      els.cohortInput.focus();
      return;
    }
    if (sNo === '') {
      showEntryError('본인의 교육생 번호(출석번호)를 숫자로 입력해 주세요. (예: 15)');
      els.studentNoInput.focus();
      return;
    }

    state.isTestMode = (cNo === '0');

    // 생년월일(예: 1965)이나 전화번호를 기수·출석번호 칸에 잘못 넣는 고령 교육생 실수 방지
    var warnKey = cNo + ':' + sNo;
    if (!skipRangeWarn && state._confirmedRangeKey !== warnKey) {
      if (parseInt(cNo, 10) > 300) {
        state._confirmedRangeKey = warnKey;
        showEntryError('입력하신 기수가 [' + cNo + '기]가 맞나요? 생년월일이 아닌 [교육 기수]를 입력해 주세요. 맞다면 시작 버튼을 한 번 더 눌러주세요.');
        return;
      }
      if (parseInt(sNo, 10) > 200) {
        state._confirmedRangeKey = warnKey;
        showEntryError('출석번호가 [' + sNo + '번]이 맞나요? 전화번호나 생년이 아닌 [교실 출석번호]를 확인해 주세요. 맞다면 시작 버튼을 한 번 더 눌러주세요.');
        return;
      }
    }

    state.cohortNo = cNo;
    state.studentNo = sNo;
    state.settings = Sync.getEffectiveSettings();

    var bank = Sync.getEffectiveQuestionBank();
    var qList = (bank.vehicles && bank.vehicles[state.vehicleId]) || [];
    if (!qList.length) {
      showEntryError('선택한 차종의 문항 데이터를 불러올 수 없습니다.');
      return;
    }

    // 사전진단(Form A) vs 사후진단(Form B 동형 변형) 자동 적용!
    state.questions = qList.map(function (q) {
      return Sync.resolveQuestionForPhase ? Sync.resolveQuestionForPhase(q, state.phase) : JSON.parse(JSON.stringify(q));
    });
    state.isPracticeMode = false;
    state.resumeRealPartAfterPractice = 0;
    state.qIndex = 0;
    state.results = [];
    state.hasConfirmedLandscape = false;

    showPartGuide(1);
  }

  /**
   * 처음 문제를 접하는 교육생이 번호 입력 없이도 조작법과 예측 원리를 바로 익히는 [예시 2문항 체험 모드]
   */
  function startPracticeSession(resumePartNo) {
    var bank = Sync.getEffectiveQuestionBank();
    var exList = (bank.examples && bank.examples[state.vehicleId]) || [];
    if (!exList.length) {
      var fallbackList = (bank.vehicles && bank.vehicles[state.vehicleId]) || [];
      if (fallbackList.length >= 6) exList = [fallbackList[0], fallbackList[5]];
    }
    if (!exList.length) return;

    state.isPracticeMode = true;
    state.resumeRealPartAfterPractice = resumePartNo || 0;
    state.realQuestionsBackup = resumePartNo ? state.questions : null;
    state.realQIndexBackup = resumePartNo ? state.qIndex : 0;
    state.questions = JSON.parse(JSON.stringify(exList));
    state.qIndex = 0;
    state.results = [];
    enterQuizWithAutoRotate(function () {
      startCurrentQuestion();
    });
  }

  /**
   * 50~60대 어른용 자동 가로 회전 + 확인 버튼 게이트
   * - Android: Fullscreen + screen.orientation.lock('landscape')로 물리 화면 자동 회전 시도
   * - iOS / 회전잠금 폰: CSS 90° 자동 가로 회전(.force-css-landscape) 즉시 적용 (설정 건드릴 필요 없음!)
   * - 회전 후 [확인] 버튼을 누르면 비로소 타이머와 문제가 시작됩니다.
   */
  function syncCssLandscapeFallback() {
    var inQuiz = document.body.classList.contains('quiz-fullscreen-mode');
    if (!inQuiz) {
      document.body.classList.remove('force-css-landscape');
      return;
    }
    var isPortrait = window.innerHeight > window.innerWidth;
    document.body.classList.toggle('force-css-landscape', isPortrait);
    updateRotateGateCopy(isPortrait);
  }

  function updateRotateGateCopy(isForcedCss) {
    var titleEl = $('rotateGateStatusTitle');
    var descEl = $('rotateGateStatusDesc');
    if (!titleEl || !descEl) return;
    if (isForcedCss) {
      titleEl.textContent = '🔄 화면을 자동으로 가로로 돌렸습니다!';
      descEl.innerHTML =
        '화면 회전 잠금을 푸실 필요 없이 <strong>자동으로 가로 화면</strong>으로 전환했습니다.<br>' +
        '스마트폰을 <strong>옆으로 편하게 눕혀 잡으신 뒤</strong> 아래 확인 버튼을 눌러주세요!';
    } else {
      titleEl.textContent = '📺 가로 전체화면 준비 완료!';
      descEl.innerHTML =
        '운전석 시야가 넓게 보이도록 <strong>가로 화면</strong>으로 전환되었습니다.<br>' +
        '화면이 가로로 잘 보이신다면 아래 <strong>[확인]</strong> 버튼을 눌러 훈련을 시작하세요!';
    }
  }

  function enterQuizWithAutoRotate(onReady) {
    showScreen('quiz');
    // 1. 네이티브 전체화면 + 가로 고정 시도 (Android Chrome / 삼성인터넷에서 실제 자동 회전!)
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        var fsProm = document.documentElement.requestFullscreen();
        if (fsProm && fsProm.then) {
          fsProm.then(function () {
            try {
              if (screen.orientation && screen.orientation.lock) {
                screen.orientation.lock('landscape').catch(function () {});
              }
            } catch (e) {}
            setTimeout(syncCssLandscapeFallback, 150);
          }).catch(function () {
            syncCssLandscapeFallback();
          });
        }
      } else if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(function () {});
      }
    } catch (e) {}

    // 2. 회전잠금·iOS 등 세로 상태 기기에는 즉시 CSS 자동 90° 가로 회전 적용
    syncCssLandscapeFallback();

    // 3. 이미 이번 훈련에서 가로 화면을 확인했으면(예: PART 2 전환) 바로 진행, 처음이면 어른용 확인 게이트 표시!
    var gate = $('rotateGateOverlay');
    if (!gate || state.hasConfirmedLandscape) {
      if (gate) gate.style.display = 'none';
      if (typeof onReady === 'function') onReady();
      return;
    }
    state.pendingAfterRotate = onReady;
    gate.style.display = 'flex';
  }

  function showEntryError(msg) {
    els.entryErrorBox.textContent = '❌ ' + msg;
    els.entryErrorBox.style.display = 'block';
  }

  function showScreen(name) {
    var isQuiz = name === 'quiz';
    document.body.classList.toggle('quiz-fullscreen-mode', isQuiz);
    if (!isQuiz) {
      document.body.classList.remove('force-css-landscape');
      if ($('rotateGateOverlay')) $('rotateGateOverlay').style.display = 'none';
      try {
        if (screen.orientation && screen.orientation.unlock) {
          screen.orientation.unlock();
        }
      } catch (e) {}
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      } catch (e) {}
    }

    els.screenEntry.style.display = name === 'entry' ? 'block' : 'none';
    els.screenGuide.style.display = name === 'guide' ? 'block' : 'none';
    els.screenQuiz.style.display = isQuiz ? 'flex' : 'none';
    els.screenPreComplete.style.display = name === 'pre_complete' ? 'block' : 'none';
    els.screenResult.style.display = name === 'result' ? 'block' : 'none';
    window.scrollTo(0, 0);
  }

  function showPartGuide(partNo) {
    state.currentGuidePartNo = partNo;
    var vMeta = Sync.getVehicleMeta(state.vehicleId);
    if ($('guideTryExampleBtn')) {
      $('guideTryExampleBtn').style.display = partNo === 1 ? 'inline-block' : 'none';
    }
    if (partNo === 1) {
      $('guideBadge').className = 'q-badge reaction';
      $('guideBadge').textContent = vMeta.icon + ' ' + vMeta.name + ' · PART 1 (1~5번)';
      $('guideTitle').textContent = '위험 발생 순간 위급정지 반응 측정';
      $('guideDesc').innerHTML =
        '주행 화면을 보다가 <strong>돌발 위험</strong>이 나타나면<br>' +
        '아래 <strong>[🚨 위급정지]</strong> 버튼(또는 화면)을 빠르게 누르세요!';
      $('guideTipBox').innerHTML =
        '<div><strong>💡 꼭 확인해 주세요</strong><br>' +
        '• <strong>시작을 누르면 화면이 자동으로 가로로 돌아갑니다!</strong> 회전 확인 버튼을 누르면 훈련이 시작됩니다.<br>' +
        '• <strong>전방 도로</strong>뿐 아니라 <strong>좌·우 사이드미러와 상단 룸미러</strong>에서도 위험이 나타납니다.' +
        (state.phase === 'post' ? '<br>• <strong>📗 교육 후(사후) 동형 평가:</strong> 교육 전과 동일한 위험 원리를 새로운 도로·기상 상황으로 측정합니다.' : '') +
        '</div>';
    } else {
      $('guideBadge').className = 'q-badge hotspot';
      $('guideBadge').textContent = vMeta.icon + ' ' + vMeta.name + ' · PART 2 (6~10번)';
      $('guideTitle').textContent = '핵심 위험 2곳 직접 터치하기';
      $('guideDesc').innerHTML =
        '화면 속에 숨어 있는 <strong>핵심 위험 2곳을 손가락으로 직접 터치</strong>하세요!<br>' +
        '전방 도로, 사각지대, 사이드·룸미러를 함께 살펴보세요.';
      $('guideTipBox').innerHTML =
        '<div><strong>💡 조작 방법</strong><br>' +
        '• 잘못 찍었으면 <strong>[↩ 방금 취소]</strong>를 누르거나 찍은 번호를 다시 누르면 지워집니다.<br>' +
        '• 핵심 위험 2곳을 찾은 뒤 <strong>[✅ 선택 완료]</strong>를 누르세요!</div>';
    }
    showScreen('guide');
  }

  /* ------------------------------------------------------------------
   * 문항 실행 루프 (Part 1 동적 반응 & Part 2 위치 클릭)
   * ------------------------------------------------------------------ */
  function cancelLoop() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function startCurrentQuestion() {
    cancelLoop();
    var q = state.questions[state.qIndex];
    var totalQ = state.questions.length;

    state.qFinished = false;
    state.braking = false;
    state.crashed = false;
    state.brakeSuccessBanner = null;
    state.crashElapsedSec = 0;
    state.lastHitMap = {};
    state.qElapsedSec = 0;
    state.earlyClicks = 0;
    state.hotspotClicks = [];
    // 매 회차마다 예측 불가능한 자연스러운 미세 타이밍 변동(±0.16초) 부여
    var baseOnset = Number(q.onsetSec || 1.45);
    state.effectiveOnsetSec = Math.max(0.95, Number((baseOnset + (Math.random() * 0.32 - 0.16)).toFixed(2)));
    state.qStartPerf = performance.now();

    $('quizCounterText').textContent = state.isPracticeMode
      ? ('🎯 연습 체험 ' + (state.qIndex + 1) + ' / ' + totalQ + ' (점수 미반영)')
      : ('문제 ' + (state.qIndex + 1) + ' / ' + totalQ);
    $('quizProgressFill').style.width = Math.round(((state.qIndex + 1) / totalQ) * 100) + '%';
    $('questionFeedbackBox').style.display = 'none';
    $('quizLiveToast').style.display = 'none';
    $('nextQuestionBtn').textContent = '다음 문항으로 이동 →';
    if ($('exitPracticeBtn')) {
      $('exitPracticeBtn').style.display = state.isPracticeMode ? 'inline-block' : 'none';
    }

    var vMeta = Sync.getVehicleMeta(state.vehicleId);
    if ($('quizContextBanner')) {
      var sit = q.situation || ((q.env && q.env.speedKmh ? '시속 ' + q.env.speedKmh + 'km/h 주행 중' : '전방 주행 중'));
      $('quizContextBanner').innerHTML =
        '<span>📍 <strong>현재 주행상황:</strong> ' + vMeta.icon + ' ' + sit + '</span>' +
        '<span style="font-size:12.5px; color:#fde68a;">👀 전방 도로 + 좌·우·룸미러 함께 확인</span>';
    }

    if (q.type === 'reaction') {
      $('quizTypeBadge').className = 'q-badge reaction';
      $('quizTypeBadge').textContent = '⚡ 인지반응 측정';
      $('quizInstructionText').textContent = '전방과 미러를 살피다가 위험 징후가 시작되면 즉시 빨간 버튼을 누르세요!';
      $('quizClickQuotaText').textContent = '';
      $('reactionControls').style.display = 'block';
      $('hotspotControls').style.display = 'none';
      $('brakeReactionBtn').disabled = false;
    } else {
      $('quizTypeBadge').className = 'q-badge hotspot';
      $('quizTypeBadge').textContent = '🎯 위험위치 탐색';
      var targetCnt = (q.hazards || []).length;
      $('quizInstructionText').textContent = '화면 속 위험 요소 ' + targetCnt + '곳을 찾아 직접 터치하세요! (미러 포함)';
      $('reactionControls').style.display = 'none';
      $('hotspotControls').style.display = 'flex';
      updateHotspotQuotaUI();
    }

    function tick(now) {
      if (state.qFinished) return;
      state.qElapsedSec = (now - state.qStartPerf) / 1000;

      var limit = q.type === 'reaction'
        ? Number(q.durationSec || state.settings.reactionDurationSec || 4.8)
        : Number(q.timeLimitSec || state.settings.hotspotTimeLimitSec || 22);
      var remain = Math.max(0, limit - state.qElapsedSec);

      updateTimerPill(remain);
      redrawCurrentScene();

      if (remain <= 0) {
        if (q.type === 'reaction') {
          finishReactionQuestion(false, null, false);
        } else {
          finishHotspotQuestion(true);
        }
        return;
      }
      state.rafId = requestAnimationFrame(tick);
    }

    state.rafId = requestAnimationFrame(tick);
  }

  function updateTimerPill(remainSec) {
    var pill = $('quizTimerPill');
    pill.textContent = remainSec.toFixed(1) + '초';
    pill.className = 'timer-pill' + (remainSec <= 5 ? ' urgent' : remainSec <= 10 ? ' warn' : '');
  }

  function redrawCurrentScene(revealOverride, hitIdsOverride) {
    var q = state.questions[state.qIndex];
    var guideSpot = null;
    if (state.isPracticeMode && !state.qFinished && !revealOverride && q) {
      var onset = Number(state.effectiveOnsetSec || q.onsetSec || 1.8);
      if (q.type === 'reaction') {
        guideSpot = state.qElapsedSec < onset
          ? { x: 0.70, y: 0.56, label: '👀 전조 단서: 정차 통학차량과 굴러나오는 공 주목!' }
          : { useCue: true, x: 0.56, y: 0.62, label: '🚨 어린이가 뛰어나옵니다! 아래 빨간 버튼 터치!' };
      } else if (Array.isArray(q.hazards) && state.hotspotClicks.length < q.hazards.length) {
        var nextHz = q.hazards[state.hotspotClicks.length] || q.hazards[0];
        if (nextHz) {
          guideSpot = {
            hzId: nextHz.id,
            x: nextHz.x,
            y: nextHz.y,
            label: '👆 연습 가이드 (' + (state.hotspotClicks.length + 1) + '/' + q.hazards.length + '): 여기를 터치해보세요!'
          };
        }
      }
    }

    Scene.renderScene(els.canvas, state.vehicleId, q, {
      elapsedSec: state.qElapsedSec,
      effectiveOnsetSec: state.effectiveOnsetSec,
      braking: state.braking,
      crashed: state.crashed,
      crashElapsedSec: state.crashElapsedSec || 0,
      reveal: !!revealOverride,
      hitIds: hitIdsOverride || {},
      clicks: state.hotspotClicks,
      practiceGuideSpot: guideSpot,
      brakeSuccessBanner: state.brakeSuccessBanner || null
    });
  }

  /**
   * 미인지 또는 사고 재현 클릭 시: 0.92초 동안 BeamNG 스타일 3D 충돌 + 파편·불꽃 + 유리파손 애니메이션 재생
   */
  function playDramaticCrashSequence(hitMapForAfter, onDone) {
    cancelLoop();
    state.crashed = true;
    state.braking = false;
    state.crashElapsedSec = 0;
    if (window.SoundFX) window.SoundFX.playCrashImpact();
    if (navigator.vibrate) navigator.vibrate([90, 40, 140]);

    var startCrash = performance.now();
    function crashTick(now) {
      var dt = (now - startCrash) / 1000;
      state.crashElapsedSec = dt;
      state.qElapsedSec += 0.016;
      redrawCurrentScene(false, hitMapForAfter);
      if (dt < 0.92) {
        state.rafId = requestAnimationFrame(crashTick);
      } else {
        cancelLoop();
        if (onDone) onDone();
      }
    }
    state.rafId = requestAnimationFrame(crashTick);
  }

  /**
   * 적시 급제동 성공 시: 효과음·연기 없이 깔끔하게 [✅ 제동 성공! + 반응시간]을 화면에 0.68초간 표시
   */
  function playEmergencyBrakeSequence(reactionMs, onDone) {
    cancelLoop();
    state.braking = true;
    state.crashed = false;
    var secStr = (reactionMs / 1000).toFixed(2) + '초';
    state.brakeSuccessBanner = {
      title: '✅ 제동 성공!',
      sub: '반응시간 ' + secStr + ' (' + reactionMs + 'ms)'
    };

    var startBrk = performance.now();
    function brakeTick(now) {
      var dt = (now - startBrk) / 1000;
      state.qElapsedSec += 0.008;
      redrawCurrentScene(false, {});
      if (dt < 0.68) {
        state.rafId = requestAnimationFrame(brakeTick);
      } else {
        cancelLoop();
        if (onDone) onDone();
      }
    }
    state.rafId = requestAnimationFrame(brakeTick);
  }

  /* ------------------------------------------------------------------
   * Part 1: 인지반응 처리
   * ------------------------------------------------------------------ */
  function handleReactionTrigger() {
    if (state.qFinished) return;
    var q = state.questions[state.qIndex];
    var nowElapsed = (performance.now() - state.qStartPerf) / 1000;
    var onset = Number(state.effectiveOnsetSec || q.onsetSec || 1.45);
    var maxEarly = Number(state.settings.maxEarlyClicksAllowed ?? 1);

    if (nowElapsed < onset) {
      state.earlyClicks++;
      if (window.SoundFX) window.SoundFX.playWarningBeep();
      if (state.earlyClicks > maxEarly) {
        finishReactionQuestion(false, null, true);
      } else {
        var toast = $('quizLiveToast');
        toast.style.display = 'block';
        toast.textContent = '⚠️ 아직 위험 징후가 나타나기 전입니다! (조기 클릭 ' + state.earlyClicks + '회 — 한 번 더 미리 누르면 오답 처리됩니다)';
      }
      return;
    }

    var reactionMs = Math.max(120, Math.round((nowElapsed - onset) * 1000));
    finishReactionQuestion(true, reactionMs, false);
  }

  function finishReactionQuestion(isHit, reactionMs, disqualifiedEarly) {
    state.qFinished = true;
    cancelLoop();
    $('brakeReactionBtn').disabled = true;
    $('quizLiveToast').style.display = 'none';

    var q = state.questions[state.qIndex];
    // 1.75초를 초과한 극심한 지연 반응이거나 미인지 시 실제 충돌 연출 작동!
    var tooLateCrash = !disqualifiedEarly && (!isHit || (reactionMs && reactionMs > 1750));

    var rec = {
      qNo: q.no,
      type: 'reaction',
      title: q.title,
      hit: isHit,
      reactionMs: isHit ? reactionMs : null,
      earlyClicks: state.earlyClicks,
      disqualifiedEarly: !!disqualifiedEarly,
      hazardZone: q.hazardZone || 'front',
      riskType: q.riskType || 'latent'
    };
    state.results.push(rec);

    var afterAnim = function () {
      var showFb = state.isPracticeMode || state.isTestMode || (state.phase === 'post' && !!state.settings.showFeedbackOnPost);
      if (showFb) {
        redrawCurrentScene(true, {});
        var speedMps = ((q.env && q.env.speedKmh) || 40) / 3.6;
        var freeDist = isHit ? (speedMps * (reactionMs / 1000)).toFixed(1) : '-';
        var precHtml = q.precursor ? '<span style="font-size:13px; color:#1e40af; display:block; margin-top:4px;">👀 <strong>사전 예측 단서:</strong> ' + q.precursor + '</span>' : '';
        var fbBanner = $('questionFeedbackBanner');
        if (isHit && !tooLateCrash) {
          fbBanner.className = reactionMs <= 1050 ? 'banner ok' : 'banner warn';
          fbBanner.innerHTML =
            '<div><strong>' + (reactionMs <= 1050 ? '✅ ABS 긴급제동 충돌 회피 성공!' : '⚠️ 간신히 정지 성공 (반응 다소 지연)') + ' — 반응시간 ' + (reactionMs / 1000).toFixed(2) + '초 (' + reactionMs + 'ms)</strong><br>' +
            '현재 속도 기준 브레이크 작동 전 공주거리: 약 <strong>' + freeDist + 'm</strong>' +
            precHtml +
            '<span style="font-size:13px; display:block; margin-top:3px;">🛡️ <strong>방어운전 해법:</strong> ' + q.explanation + '</span></div>';
        } else {
          fbBanner.className = 'banner danger';
          fbBanner.innerHTML =
            '<div><strong>' + (disqualifiedEarly ? '❌ 위험 발생 전 연속 클릭 (오탐 실격)' : (isHit ? '💥 제동거리 부족 충돌! (반응 ' + (reactionMs / 1000).toFixed(2) + '초 지연)' : '💥 미인지 정면/측면 충돌 발생!')) + '</strong><br>' +
            '핵심 위험: <strong>' + ((q.cueActor && q.cueActor.label) || q.title) + '</strong>' +
            precHtml +
            '<span style="font-size:13px; display:block; margin-top:3px;">🛡️ <strong>방어운전 해법:</strong> ' + q.explanation + '</span></div>';
        }
        if (state.isPracticeMode && state.qIndex === state.questions.length - 1) {
          $('nextQuestionBtn').textContent = state.resumeRealPartAfterPractice ? '✅ 연습 완료 · 본 문항 시작하기 ▶' : '✅ 연습 완료 · 입실 화면으로 돌아가기 →';
        }
        $('reactionControls').style.display = 'none';
        $('questionFeedbackBox').style.display = 'block';
      } else {
        setTimeout(advanceNextStep, 180);
      }
    };

    if (tooLateCrash) {
      playDramaticCrashSequence({}, afterAnim);
    } else if (isHit) {
      playEmergencyBrakeSequence(reactionMs, afterAnim);
    } else {
      afterAnim();
    }
  }

  /* ------------------------------------------------------------------
   * Part 2: 위험 위치 직접 터치(Hotspot) 처리
   * ------------------------------------------------------------------ */
  function updateHotspotQuotaUI() {
    var q = state.questions[state.qIndex];
    var targetCnt = (q.hazards || []).length;
    var maxClicks = targetCnt + Number(state.settings.extraHotspotClicksAllowed ?? 1);
    $('quizClickQuotaText').textContent = '선택: ' + state.hotspotClicks.length + ' / 최대 ' + maxClicks + '회';
  }

  function handleHotspotTap(nx, ny) {
    var q = state.questions[state.qIndex];
    var nowMs = Math.round(performance.now() - state.qStartPerf);

    // 이미 찍은 마커 근처를 다시 누르면 취소(토글) 처리
    for (var i = 0; i < state.hotspotClicks.length; i++) {
      var prev = state.hotspotClicks[i];
      var dPrev = Math.hypot(nx - prev.x, (ny - prev.y) * (9 / 16));
      if (dPrev < 0.045) {
        state.hotspotClicks.splice(i, 1);
        updateHotspotQuotaUI();
        redrawCurrentScene();
        return;
      }
    }

    var targetCnt = (q.hazards || []).length;
    var maxClicks = targetCnt + Number(state.settings.extraHotspotClicksAllowed ?? 1);
    if (state.hotspotClicks.length >= maxClicks) {
      var toast = $('quizLiveToast');
      toast.style.display = 'block';
      toast.textContent = '⚠️ 최대 터치 횟수(' + maxClicks + '회)에 도달했습니다. 수정하려면 기존 번호를 다시 누르거나 [취소]를 누르세요.';
      return;
    }

    $('quizLiveToast').style.display = 'none';
    state.hotspotClicks.push({ x: nx, y: ny, timeMs: nowMs });
    updateHotspotQuotaUI();
    redrawCurrentScene();
  }

  function finishHotspotQuestion() {
    state.qFinished = true;
    cancelLoop();
    $('quizLiveToast').style.display = 'none';

    var q = state.questions[state.qIndex];
    var hazards = q.hazards || [];
    var hitMap = {};
    var foundHazards = [];
    var falseClicks = 0;

    state.hotspotClicks.forEach(function (click) {
      var bestHz = null;
      var bestDist = 999;
      hazards.forEach(function (hz) {
        if (hitMap[hz.id]) return;
        // 16:9 화면비를 고려한 정규화 유클리드 거리 계산 + 실사 지면 접지 좌표(_screenX/_screenY) 동기화
        var targetX = typeof hz._screenX === 'number' ? hz._screenX : hz.x;
        var targetY = typeof hz._screenY === 'number' ? hz._screenY : hz.y;
        var dx = click.x - targetX;
        var dy = (click.y - targetY) * (9 / 16);
        var dist = Math.hypot(dx, dy);
        var tol = Math.max(hz.r || 0.108, 0.112);
        if (dist <= tol && dist < bestDist) {
          bestDist = dist;
          bestHz = hz;
        }
      });

      if (bestHz) {
        hitMap[bestHz.id] = true;
        click.matchedHazardId = bestHz.id;
        foundHazards.push({
          id: bestHz.id,
          label: bestHz.label,
          zone: bestHz.zone || 'front',
          riskType: bestHz.riskType || 'visible',
          detectedMs: click.timeMs,
          order: foundHazards.length + 1
        });
      } else {
        falseClicks++;
      }
    });

    var missedLabels = hazards
      .filter(function (hz) { return !hitMap[hz.id]; })
      .map(function (hz) { return hz.label; });

    state.results.push({
      qNo: q.no,
      type: 'hotspot',
      title: q.title,
      hitCount: foundHazards.length,
      targetCount: hazards.length,
      falseClicks: falseClicks,
      foundHazards: foundHazards,
      missedLabels: missedLabels
    });

    state.lastHitMap = hitMap;
    // 교육전(pre)에는 정답 유출 방지를 위해 숨기되, 연습 모드 · 0기(테스트 모드) · 교육후에는 즉시 피드백 허용
    var showFb = state.isPracticeMode || state.isTestMode || (state.phase === 'post' && !!state.settings.showFeedbackOnPost);
    if (showFb) {
      state.crashed = false;
      redrawCurrentScene(true, hitMap);
      var fbBanner = $('questionFeedbackBanner');
      var allFound = foundHazards.length === hazards.length && falseClicks === 0;
      var precHtml2 = q.precursor ? '<span style="font-size:13px; color:#1e40af; display:block; margin-top:4px;">👀 <strong>사전 예측 단서:</strong> ' + q.precursor + '</span>' : '';
      fbBanner.className = allFound ? 'banner ok' : 'banner warn';
      fbBanner.innerHTML =
        '<div><strong>🎯 ' + hazards.length + '개 위험 중 ' + foundHazards.length + '개 인지 성공' +
        (falseClicks > 0 ? ' (오탐 클릭 ' + falseClicks + '회)' : '') + '</strong><br>' +
        (missedLabels.length ? '<span style="color:#b91c1c; font-weight:700;">놓친 위험: ' + missedLabels.join(' / ') + '</span><br>' : '') +
        precHtml2 +
        '<span style="font-size:13px; display:block; margin-top:3px;">🛡️ <strong>방어운전 해법:</strong> ' + q.explanation + '</span></div>';
      if (state.isPracticeMode && state.qIndex === state.questions.length - 1) {
        $('nextQuestionBtn').textContent = state.resumeRealPartAfterPractice ? '✅ 연습 완료 · 본 문항 시작하기 ▶' : '✅ 연습 완료 · 입실 화면으로 돌아가기 →';
      }
      $('hotspotControls').style.display = 'none';
      $('questionFeedbackBox').style.display = 'block';
    } else {
      advanceNextStep();
    }
  }

  function advanceNextStep() {
    var prevQ = state.questions[state.qIndex];
    state.qIndex++;
    if (state.qIndex >= state.questions.length) {
      if (state.isPracticeMode) {
        state.isPracticeMode = false;
        if (state.resumeRealPartAfterPractice && state.realQuestionsBackup) {
          state.questions = state.realQuestionsBackup;
          state.qIndex = state.realQIndexBackup || 0;
          var rp = state.resumeRealPartAfterPractice;
          state.resumeRealPartAfterPractice = 0;
          showPartGuide(rp);
        } else {
          showScreen('entry');
        }
        return;
      }
      finalizeAndRenderReport();
      return;
    }
    var nextQ = state.questions[state.qIndex];
    if (prevQ.type === 'reaction' && nextQ.type === 'hotspot') {
      showPartGuide(2);
    } else {
      startCurrentQuestion();
    }
  }

  /* ------------------------------------------------------------------
   * 세션 집계 · 자동 기수 저장 · 개인 정밀 리포트 렌더링
   * ------------------------------------------------------------------ */
  function finalizeAndRenderReport() {
    var zoneStats = {
      front: { total: 0, hits: 0, sumMs: 0 },
      right_blind: { total: 0, hits: 0, sumMs: 0 },
      left_blind: { total: 0, hits: 0, sumMs: 0 },
      mirror: { total: 0, hits: 0, sumMs: 0 }
    };
    var riskStats = {
      visible: { total: 0, hits: 0, sumMs: 0 },
      latent: { total: 0, hits: 0, sumMs: 0 }
    };

    var rHits = 0;
    var rTimes = [];
    var earlyTotal = 0;
    var hsHits = 0;
    var hsTotal = 0;
    var falseTotal = 0;

    state.questions.forEach(function (q, idx) {
      var res = state.results[idx];
      if (!res) return;
      if (q.type === 'reaction') {
        var z = q.hazardZone || 'front';
        var rk = q.riskType || 'latent';
        if (zoneStats[z]) zoneStats[z].total++;
        if (riskStats[rk]) riskStats[rk].total++;
        earlyTotal += res.earlyClicks || 0;
        if (res.hit && res.reactionMs) {
          rHits++;
          rTimes.push(res.reactionMs);
          if (zoneStats[z]) {
            zoneStats[z].hits++;
            zoneStats[z].sumMs += res.reactionMs;
          }
          if (riskStats[rk]) {
            riskStats[rk].hits++;
            riskStats[rk].sumMs += res.reactionMs;
          }
        }
      } else {
        var hzList = q.hazards || [];
        hsTotal += hzList.length;
        hsHits += res.hitCount || 0;
        falseTotal += res.falseClicks || 0;

        var foundById = {};
        (res.foundHazards || []).forEach(function (fh) { foundById[fh.id] = fh; });

        hzList.forEach(function (hz) {
          var z2 = hz.zone || 'front';
          var rk2 = hz.riskType || 'visible';
          if (zoneStats[z2]) zoneStats[z2].total++;
          if (riskStats[rk2]) riskStats[rk2].total++;
          var matched = foundById[hz.id];
          if (matched) {
            if (zoneStats[z2]) {
              zoneStats[z2].hits++;
              zoneStats[z2].sumMs += matched.detectedMs;
            }
            if (riskStats[rk2]) {
              riskStats[rk2].hits++;
              riskStats[rk2].sumMs += matched.detectedMs;
            }
          }
        });
      }
    });

    var avgRt = rTimes.length
      ? Math.round(rTimes.reduce(function (a, b) { return a + b; }, 0) / rTimes.length)
      : 1850;

    var reactionScore = (rHits / 5) * 50 - Math.min(12, earlyTotal * 3);
    var hotspotScore = hsTotal > 0 ? (hsHits / hsTotal) * 50 - Math.min(12, falseTotal * 2.5) : 0;
    var totalScore = Math.max(0, Math.min(100, Math.round(reactionScore + hotspotScore)));

    var summary = {
      totalScore: totalScore,
      reactionHitCount: rHits,
      avgReactionMs: avgRt,
      totalEarlyClicks: earlyTotal,
      hotspotHitCount: hsHits,
      hotspotTotalCount: hsTotal,
      totalFalseClicks: falseTotal,
      zoneStats: zoneStats,
      riskStats: riskStats
    };
    summary.style = Sync.classifyDriverStyle(summary);

    var cohortKey = Sync.buildCohortKey(state.year, state.vehicleId, state.cohortNo);
    var cohortLabel = Sync.formatCohortLabel(state.year, state.vehicleId, state.cohortNo);

    var record = {
      submissionId: 'HPT-' + cohortKey + '-S' + state.studentNo + '-' + state.phase + '-' + Date.now().toString(36),
      submittedAt: new Date().toISOString(),
      eduDate: state.eduDate,
      year: state.year,
      vehicleId: state.vehicleId,
      cohortNo: state.cohortNo,
      cohortKey: cohortKey,
      cohortLabel: cohortLabel,
      studentNo: state.studentNo,
      ageGroup: state.ageGroup,
      phase: state.phase,
      isTestMode: !!state.isTestMode,
      summary: summary,
      details: state.results
    };
    state.lastSavedRecord = record;

    // [핵심] 정규 기수의 교육 전(pre) 완료 시에는 점수·정답 스포일러 없이 제출완료 화면만 표시! (0기 테스트 모드는 즉시 결과지 확인 가능)
    if (record.phase === 'pre' && !record.isTestMode) {
      $('preCompleteMeta').textContent = Sync.formatStudentCode(record.year, record.cohortNo, record.studentNo) + ' (' + record.cohortLabel + ')';
      var pBanner = $('preSyncStatusBanner');
      pBanner.className = 'banner info';
      pBanner.textContent = '⏳ 사전진단 데이터를 중앙 서버로 안전하게 저장 중입니다...';
      showScreen('pre_complete');
      Sync.submitTrainingRecord(record).then(function (res) {
        updateSyncBanner(res);
      });
      return;
    }

    // [교육 후(post) 또는 0기 테스트] 완료 시: 그래픽 정밀 분석 결과지 렌더링!
    showScreen('result');
    var syncBanner = $('syncStatusBanner');
    syncBanner.className = 'banner info';
    syncBanner.textContent = '⏳ 훈련 결과를 분석하고 있습니다...';

    if (record.phase === 'post' && !record.isTestMode) {
      Sync.fetchStudentPreRecord(record.cohortKey, record.studentNo).then(function (preRec) {
        renderReportUI(record, preRec);
      });
    } else {
      renderReportUI(record, null);
    }

    Sync.submitTrainingRecord(record).then(function (res) {
      updateSyncBanner(res);
    });
  }

  function updateSyncBanner(res) {
    var isPreHidden = state.lastSavedRecord && state.lastSavedRecord.phase === 'pre' && !state.lastSavedRecord.isTestMode;
    var syncBanner = $(isPreHidden ? 'preSyncStatusBanner' : 'syncStatusBanner');
    var retryBtn = $(isPreHidden ? 'preRetryUploadBtn' : 'retryUploadBtn');
    var codeTxt = Sync.formatStudentCode(state.lastSavedRecord.year, state.lastSavedRecord.cohortNo, state.lastSavedRecord.studentNo);
    if (res && res.ok) {
      retryBtn.style.display = 'none';
      syncBanner.className = 'banner ok';
      if (res.mode === 'test_mode') {
        syncBanner.innerHTML = '🧪 <strong>[0기 테스트 모드] 분석 완료!</strong> 정규 기수 통계에는 합산되지 않으며 아래에서 그래픽 레포트를 바로 확인하실 수 있습니다.';
      } else if (res.mode === 'cloud') {
        syncBanner.innerHTML = '✅ <strong>자동 기수 등록 및 중앙 서버 제출 완료!</strong> (식별코드: <strong>' + codeTxt + '</strong>)';
      } else {
        syncBanner.innerHTML = '✅ <strong>훈련 기록 저장 완료!</strong> (식별코드: <strong>' + codeTxt + '</strong>)';
      }
    } else {
      retryBtn.style.display = 'inline-block';
      syncBanner.className = 'banner warn';
      syncBanner.innerHTML = '⚠️ <strong>기기 내부에 안전하게 임시 저장되었습니다.</strong> 인터넷 연결 확인 후 [서버 재전송하기]를 눌러주세요.';
    }
  }

  function renderReportUI(record, preRec) {
    var container = $('visualReportContainer');
    if (container && window.ReportCharts) {
      container.innerHTML = window.ReportCharts.buildVisualReportHtml(record, preRec, state.questions, { expandTips: false });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
