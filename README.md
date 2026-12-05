# TS 화성교통안전체험교육센터 — 차종별 3D 실전 위험예측훈련 시스템 (HPT v5.0)

사전 명단(엑셀) 업로드 없이 **교육생이 QR코드를 스캔해 교육일자·차종·기수(`0`=테스트)·번호만 입력하면 `연도 - 교육기수 - 교육생번호` 체계로 자동 분류·집계**되고, **Three.js 실시간 3D 주행 시뮬레이터**와 **그래픽 진단 레포트**로 인지반응 시간 및 시야 영역별 인지 속도를 정밀 측정하는 웹 애플리케이션입니다.

---

## 📁 프로젝트 폴더 구성 (`hwaseong-hazard-app/`)

```text
hwaseong-hazard-app/
├── index.html                    # 교육생용 3D 위험예측훈련 웹앱 (일자·기수·번호 입실 + 0기 테스트 모드)
├── admin.html                    # 관리자 통합 포털 (기수 자동분석 · 교육생 그래픽 정밀분석 · QR 발사기 · 문항편집기)
├── config.js                     # ⭐ Apps Script 웹앱 URL / 스프레드시트 URL / 관리자 비밀번호 설정
├── questions.json                # 4개 차종 × 10문항 = 총 40문항 3D 시나리오 DB
├── assets/
│   ├── style.css                 # 반응형 UI 및 A4 QR 포스터 / 레포트 인쇄 스타일시트
│   ├── default-questions.js      # 오프라인/로컬 즉시 실행용 내장 40문항 DB
│   ├── scene-engine.js           # Three.js 실시간 3D 주행 월드 + 차종별 고정형 콕핏 & 3D 미러 뷰포트 엔진
│   ├── report-charts.js          # 도넛 게이지 · 전후 비교 차트 · 4영역 레이더 차트 · 반응시간 막대그래프 모듈
│   ├── storage-sync.js           # 연도-기수-번호 정규화 · 0기 테스트 분리 · Google Sheets 동기화 모듈
│   ├── trainee-app.js            # 교육생 1~5번(반응시간) & 6~10번(위치탐색·영역속도) 측정 로직
│   ├── qrcode-mini.js            # 강의실 QR코드 벡터 생성기
│   └── admin-app.js              # 관리자 기수 문제점 자동진단 · 개인별 정밀 분석 모달 · CSV 내보내기
└── google-apps-script/
    └── Code.gs                   # 구글 스프레드시트 양방향 DB 스크립트 (동시 접속 Lock 처리 포함)
```

---

## 🚀 실제 교육 투입을 위한 무료 배포 전 과정 (예산 0원 · 총 10분 소요)

서버 PC를 켜두거나 포트포워딩을 관리할 필요 없이 **구글 스프레드시트(중앙 DB) + GitHub Pages(무료 HTTPS 웹 호스팅)** 조합으로 영구 무장애 운영됩니다.

### 1단계. 중앙 데이터 수집용 구글 스프레드시트 & Apps Script 배포 (약 4분)

1. 화성센터 업무용 구글 계정으로 로그인한 뒤 주소창에 **[https://sheets.new](https://sheets.new)** 를 입력해 새 스프레드시트를 만듭니다.
2. 문서 제목을 **`화성센터 위험예측훈련 통합DB`** 등으로 변경하고, 현재 주소창의 URL(`https://docs.google.com/spreadsheets/d/.../edit`)을 복사해 둡니다.
3. 상단 메뉴 **[확장 프로그램] → [Apps Script]** 클릭 → 기존 코드를 지우고 `google-apps-script/Code.gs` 파일 내용을 전체 복사해 붙여넣은 뒤 저장(`Ctrl + S`)합니다.
4. 상단 함수 선택창에서 **`setupSheets`** 선택 후 **[실행]** 클릭
   - 권한 검토 창이 뜨면 **[권한 검토] → 계정 선택 → [고급] → [...(안전하지 않음)으로 이동] → [허용]**을 차례대로 누릅니다.
   - 스프레드시트에 `기수별_자동집계`, `전체응답_리포트`, `_RAW_DB`, `_CONFIG_DB` 탭이 자동 생성됩니다.
5. 우측 상단 **[배포] → [새 배포]** 클릭 → 유형(톱니바퀴)에서 **[웹 앱]** 선택:
   - **다음 사용자 권한으로 실행**: `나`
   - **액세스 권한이 있는 사용자**: **`모든 사용자`** *(필수! 그래야 교육생이 구글 로그인 없이 바로 제출됩니다)*
6. **[배포]** 클릭 후 발급된 **웹 앱 URL**(`https://script.google.com/macros/s/.../exec`)을 복사합니다.

---

### 2단계. `config.js` 설정 파일 입력 (약 1분)

`config.js` 파일을 메모장(또는 에디터)으로 열어 아래 3가지를 입력하고 저장합니다.

```js
API_URL: 'https://script.google.com/macros/s/여기에_웹앱_URL_붙여넣기/exec',
SPREADSHEET_URL: 'https://docs.google.com/spreadsheets/d/여기에_시트_URL_붙여넣기/edit',
ADMIN_PASSWORD: '원하는_관리자_비밀번호', // 기본값: admin1234!@
```

---

### 3단계. GitHub Pages 무료 HTTPS 웹사이트 배포 (약 3분)

1. [https://github.com](https://github.com) 로그인 → 우측 상단 **`+` → `New repository`** 클릭
2. **Repository name**에 `hwaseong-hazard` 입력 → **Public** 선택 → **`Create repository`** 클릭
3. **`uploading an existing file`** 클릭 → `hwaseong-hazard-app` 폴더 **안의 내용물 전체**(`index.html`, `admin.html`, `config.js`, `questions.json`, `assets`, `google-apps-script`, `README.md`)를 드래그해 올린 뒤 **`Commit changes`** 클릭
4. 상단 **[Settings] → 좌측 [Pages]** → **Branch: `main` / `/(root)`** 선택 후 **[Save]** 클릭
5. 1~2분 뒤 배포 주소가 활성화됩니다:
   - **교육생 접속 주소**: `https://<깃허브아이디>.github.io/hwaseong-hazard/`
   - **관리자 포털 주소**: `https://<깃허브아이디>.github.io/hwaseong-hazard/admin.html`

---

### 4단계. 현장 운영 방법 (강사용 2분 가이드)

1. 강의실 PC에서 **관리자 포털(`.../admin.html`)**에 접속해 비밀번호(`admin1234!@`)로 로그인합니다.
2. **[🛠️ 4. 문항 변경 · 설정 · 서버연동]** 탭에서 **`[🔍 연결 확인 (Ping)]`** 버튼을 눌러 초록색 연결 성공 배너가 뜨는지 확인합니다.
3. **[📱 3. 강의실 QR 코드 · 포스터]** 탭으로 이동합니다:
   - **방법 A (프로젝터 띄우기 추천)**: `차종(예: 버스)` · `기수(예: 48)` · `단계(교육 전)`를 고르면 우측에 QR이 즉시 만들어집니다. 교육생이 스캔하면 차종·기수·단계가 이미 입력되어 있어 **본인 출석번호만 입력하고 바로 시작**합니다!
   - **방법 B (강의실 벽 상시 포스터)**: `강의실 상시 부착용 통합 QR`을 선택해 **[🖨️ A4 인쇄]** 후 벽면에 코팅 부착하면 매 기수마다 바꿀 필요 없이 영구 사용 가능합니다.
4. 교육생들이 문제를 다 풀면 **[📊 1. 기수 평균 · 문제점 분석]** 탭에서 **`[🔄 새로고침]`**을 누릅니다:
   - 별도 명단 입력 없이도 **`2026년 버스 48기`**가 자동 생성되며, **출석번호 중 안 낸 번호**, **가장 취약한 시야 영역(예: 우측 사이드미러)**, **최다 오답 문항**이 자동으로 요약되어 강사가 즉시 맞춤 강의를 진행할 수 있습니다.
