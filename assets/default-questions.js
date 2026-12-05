/**
 * 화성교통안전체험교육센터 — 고시인성 라운드 3D & 버스 차내 룸미러 문항 DB (v9.0)
 */
window.DEFAULT_QUESTION_BANK = {
  "version": "9.0.0",
  "updatedAt": "2026-12-05",
  "vehicles": {
    "bus": [
      {
        "id": "bus_q1",
        "no": 1,
        "type": "reaction",
        "title": "정류장 진입 중 스마트폰 보행자 차도 발디딤",
        "env": {
          "weather": "day",
          "road": "bus_stop",
          "turnSignal": "right",
          "speedKmh": 35
        },
        "durationSec": 5.5,
        "onsetSec": 1.65,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "ped_phone",
          "preX": 0.78,
          "preY": 0.56,
          "postX": 0.62,
          "postY": 0.66,
          "label": "스마트폰 보며 차도로 내려서는 승객",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "bus_shelter",
            "x": 0.83,
            "y": 0.48
          },
          {
            "kind": "car_ahead",
            "x": 0.56,
            "y": 0.44
          }
        ],
        "explanation": "정류장 진입 시 버스를 보지 않고 스마트폰을 본 채 연석 아래 차도로 미리 내려서는 승객이 많습니다. 진입 30m 전부터 감속 및 경음기·방어 제동 준비가 필수입니다.",
        "situation": "시속 35km/h · 우측 깜빡이 켜고 버스정류장 진입 중",
        "precursor": "정류장 표지판 앞에서 보행자가 고개를 푹 숙인 채 밝게 켜진 스마트폰만 보며 연석 끝으로 걸어 나오는 전조 자세가 보입니다."
      },
      {
        "id": "bus_q2",
        "no": 2,
        "type": "reaction",
        "title": "우회전 진입 중 우측 사이드미러 배달 이륜차 급접근",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 25
        },
        "durationSec": 5.7,
        "onsetSec": 1.95,
        "hazardZone": "mirror",
        "riskType": "latent",
        "cueActor": {
          "kind": "mirror_moto_right",
          "preX": 0.935,
          "preY": 0.44,
          "postX": 0.935,
          "postY": 0.44,
          "label": "우측 사이드미러로 급격히 파고드는 배달 오토바이",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "crosswalk",
            "x": 0.55,
            "y": 0.58
          },
          {
            "kind": "car_oncoming",
            "x": 0.4,
            "y": 0.45
          }
        ],
        "explanation": "대형버스는 우회전 시 내륜차 공간을 노리고 우측 틈새로 파고드는 이륜차 사고가 빈번합니다. 회전 직전 반드시 우측 사이드미러 하단까지 재확인해야 합니다.",
        "situation": "시속 25km/h · 교차로 우회전 진입 중 (우측 깜빡이 ON)",
        "precursor": "우회전으로 차체 우측 공간이 넓어지는 순간, 우측 사이드미러 뒤쪽에서 전조등을 켠 배달 오토바이가 연석 틈새로 빠르게 붙는 모습이 먼저 포착됩니다."
      },
      {
        "id": "bus_q3",
        "no": 3,
        "type": "reaction",
        "title": "정류장 출발 직후 차내 룸미러 속 중문(하차문) 승객 끼임·이동 위험",
        "env": {
          "weather": "day",
          "road": "bus_stop",
          "turnSignal": "left",
          "speedKmh": 15
        },
        "durationSec": 5.5,
        "onsetSec": 1.55,
        "hazardZone": "mirror",
        "riskType": "visible",
        "cueActor": {
          "kind": "mirror_bus_passenger",
          "preX": 0.5,
          "preY": 0.085,
          "postX": 0.5,
          "postY": 0.085,
          "label": "차내 룸미러에 포착된 중문(하차문) 부근 이동·끼임 위험 승객",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          },
          {
            "kind": "car_ahead",
            "x": 0.55,
            "y": 0.46
          }
        ],
        "explanation": "버스의 룸미러는 뒤차가 아니라 차내 승객과 중문 안전을 확인하는 거울입니다. 출발 전 좌측 사이드미러와 함께 반드시 차내 룸미러로 승객 착석 및 중문 안전을 확인하세요.",
        "situation": "시속 15km/h · 정류장 승하차 후 좌측 깜빡이 켜고 출발 중",
        "precursor": "좌측 사이드미러로 본선 합류만 보는 사이, 상단 차내 룸미러 안에 중문(하차문) 쪽으로 뒤늦게 뛰어 내려가거나 문에 근접한 승객이 포착됩니다."
      },
      {
        "id": "bus_q4",
        "no": 4,
        "type": "reaction",
        "title": "[교통위험학] 전방 택시 승객 발견 급정거 & 타이어 스키드",
        "env": {
          "weather": "rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 45
        },
        "durationSec": 5.7,
        "onsetSec": 2.1,
        "hazardZone": "front",
        "riskType": "visible",
        "cueActor": {
          "kind": "taxi_brake_ahead",
          "preX": 0.55,
          "preY": 0.51,
          "postX": 0.55,
          "postY": 0.63,
          "label": "보도 손님을 보고 방향지시등 없이 급제동하는 앞 택시",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "ped_waving",
            "x": 0.78,
            "y": 0.49
          },
          {
            "kind": "mirror_bus_passenger",
            "x": 0.5,
            "y": 0.085
          }
        ],
        "explanation": "교통위험학 핵심 사례: 우측 보도의 손님을 본 선행 택시는 방향지시등 없이 급제동합니다. 버스가 뒤늦게 급브레이크를 밟으면 추돌 또는 차내 승객 전도 중상해가 발생합니다.",
        "situation": "빗길 시속 45km/h · 도심 차로 직진 추종 주행 중",
        "precursor": "우측 보도블록 끝에서 빨간 옷 승객이 팔을 높이 흔들며 택시를 부르고, 앞 택시의 우측 깜빡이가 켜지며 우측으로 차체가 쏠리는 전조가 먼저 나타납니다."
      },
      {
        "id": "bus_q5",
        "no": 5,
        "type": "reaction",
        "title": "정차 학원차량 앞 사각지대 어린이 돌발 횡단",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "durationSec": 5.6,
        "onsetSec": 1.75,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.75,
          "preY": 0.53,
          "postX": 0.55,
          "postY": 0.64,
          "label": "정차 학원 승합차 앞에서 갑자기 뛰어나오는 어린이",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.75,
            "y": 0.54
          },
          {
            "kind": "car_oncoming",
            "x": 0.39,
            "y": 0.47
          }
        ],
        "explanation": "어린이 통학버스·학원차량이 정차해 있으면 차체 앞뒤로 어린이가 뛰어든다고 가정하고 일시정지 수준으로 감속 통과해야 합니다.",
        "situation": "시속 30km/h · 어린이보호구역(스쿨존) 직진 통과 중",
        "precursor": "암적색 스쿨존 도로 우측에 노란 학원 승합차가 비상등을 켜고 정차해 있어, 차체 앞 사각지대에서 어린이가 튀어나올 수 있음을 미리 예고합니다."
      },
      {
        "id": "bus_q6",
        "no": 6,
        "type": "hotspot",
        "title": "교차로 우회전 내륜차·리어스윙 복합 위험 탐색",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.77,
            "y": 0.61,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_curb",
            "label": "우측 연석 끝단 보행자 (내륜차 보도침범 위험)"
          },
          {
            "id": "h2",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_kickboard_right",
            "label": "우측 사이드미러 속 접근 전동킥보드"
          },
          {
            "id": "h3",
            "x": 0.59,
            "y": 0.51,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "cyclist_cross",
            "label": "우회전 횡단보도 진입 자전거"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_car_left_close",
            "label": "좌측 미러 근접 승용차 (리어스윙 60cm 침범 주의)"
          }
        ],
        "explanation": "대형버스 우회전 시에는 ①전방 횡단보도뿐 아니라 ②우측 연석 내륜차 궤적, ③우측 미러 이륜차/PM, ④좌측 후미 리어스윙(최대 60cm 바깥 돌출) 4대 사각을 동시에 점검해야 합니다.",
        "situation": "시속 20km/h · 사거리 교차로 우회전 진행 중 (우측 깜빡이 ON)",
        "precursor": "우회전 횡단보도의 자전거, 연석 끝 보행자(내륜차 궤적), 우측 미러 전동킥보드, 좌측 미러 근접 승용차(리어스윙 반경) 4곳이 동시에 맞물린 복합 상황입니다."
      },
      {
        "id": "bus_q7",
        "no": 7,
        "type": "hotspot",
        "title": "정류장 불법주정차로 인한 이격 정차 시 위험 탐색",
        "env": {
          "weather": "day",
          "road": "bus_stop",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.72,
            "y": 0.57,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "senior_step",
            "label": "차도로 내려와 다가오는 고령 승객"
          },
          {
            "id": "h2",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "이격된 틈새(우측 미러)로 파고드는 배달 이륜차"
          },
          {
            "id": "h3",
            "x": 0.79,
            "y": 0.47,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "parked_suv_ped",
            "label": "정류장 앞 불법주정차 SUV 뒤 은폐 보행자"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_left",
            "label": "좌측 사이드미러 속 추월 진입 차량"
          }
        ],
        "explanation": "불법주정차 때문에 보도와 떨어져 이격 정차할 때 가장 치명적인 사고가 우측 틈새 오토바이와 하차 승객의 충돌입니다. 개문 전 우측 미러 재확인이 생명선입니다.",
        "situation": "시속 20km/h · 정류장 불법주정차 때문에 보도와 떨어져 이격 정차 진입 중",
        "precursor": "정류장 앞 SUV가 시야를 가려 그 뒤에서 보행자가 고개를 내밀고, 벌어진 우측 틈새로 오토바이와 고령 승객이 동시에 접근하고 있습니다."
      },
      {
        "id": "bus_q8",
        "no": 8,
        "type": "hotspot",
        "title": "야간 도심 편도 1차로 교행 및 골목 사각 탐색",
        "env": {
          "weather": "night",
          "road": "alley",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.34,
            "y": 0.56,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "latent",
            "actor": "truck_hidden_ped",
            "label": "좌측 정차 트럭 뒤 어두운 옷 보행자"
          },
          {
            "id": "h2",
            "x": 0.54,
            "y": 0.49,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "kickboard_dark",
            "label": "전방 차선 가장자리 무등화 전동킥보드"
          },
          {
            "id": "h3",
            "x": 0.8,
            "y": 0.48,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "alley_headlight",
            "label": "우측 골목 출구에서 비치는 차량 전조등 불빛"
          }
        ],
        "explanation": "야간에는 전조등 불빛 범위 밖의 어두운 복장 보행자와 골목길 간접 불빛(전조등 반사광)을 통해 보이지 않는 진입 차량을 미리 예측해야 합니다.",
        "situation": "야간 시속 30km/h · 상가·이면도로 직진 주행 중",
        "precursor": "좌측 정차 탑차 뒤 그림자 속 보행자, 차로 가장자리 어두운 킥보드, 우측 골목 출구에서 비쳐 나오는 진입 차량 전조등 불빛이 핵심 예측 단서입니다."
      },
      {
        "id": "bus_q9",
        "no": 9,
        "type": "hotspot",
        "title": "어린이보호구역(스쿨존) 하교 시간 전방·하단 사각 탐색",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.6,
            "y": 0.63,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "rolling_ball",
            "label": "차도 안으로 굴러 들어온 축구공"
          },
          {
            "id": "h2",
            "x": 0.77,
            "y": 0.59,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "child_chasing",
            "label": "공을 보고 차도로 뛰어나오려는 어린이"
          },
          {
            "id": "h3",
            "x": 0.815,
            "y": 0.29,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "under_mirror_child",
            "label": "전방 하단 사각거울(언더미러) 속 작은 어린이"
          },
          {
            "id": "h4",
            "x": 0.34,
            "y": 0.47,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "uturn_car",
            "label": "대향차선 중앙선 침범 불법 유턴 시도 차량"
          }
        ],
        "explanation": "공이 굴러오면 반드시 뒤따라 어린이가 튀어나옵니다. 또한 버스 정차·서행 중에는 운전석 바로 아래 사각지대를 비추는 전방 언더미러 확인이 필수입니다.",
        "situation": "시속 25km/h · 하교 시간 스쿨존 서행 주행 중",
        "precursor": "차도로 통통 튀며 굴러나온 축구공과 이를 쫓아 몸을 숙인 어린이, 버스 코앞 사각을 비추는 전방 언더미러 속 어린이, 대향 불법 유턴 차량을 함께 읽어야 합니다."
      },
      {
        "id": "bus_q10",
        "no": 10,
        "type": "hotspot",
        "title": "우천 시 간선도로 버스전용차로 진출입 위험 탐색",
        "env": {
          "weather": "rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 45
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.41,
            "y": 0.57,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "cutin_sedan",
            "label": "실선 구간에서 전용차로로 급끼어들기 하는 승용차"
          },
          {
            "id": "h2",
            "x": 0.57,
            "y": 0.44,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "bus_stopped_ahead",
            "label": "전방 정류장 꼬리물기 정체 중인 선행 버스"
          },
          {
            "id": "h3",
            "x": 0.77,
            "y": 0.6,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_umbrella",
            "label": "우산을 깊게 써 시야가 가린 보도 끝 보행자"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_bus_passenger",
            "label": "차내 룸미러 속 손잡이를 놓친 입석 승객 (급제동 시 차내 전도 위험)"
          }
        ],
        "explanation": "빗길에서 끼어드는 승용차와 전방 정차 버스를 늦게 발견해 급제동하면 차내 룸미러 속 입석 승객이 크게 넘어집니다(차내 전도사고). 평소보다 차간거리를 1.5배 이상 확보해 부드럽게 감속하세요.",
        "situation": "빗길 시속 45km/h · 우천 도심 간선도로 주행 중",
        "precursor": "전방 정류장 앞 정차 버스(원거리)와 좌측 1차로에서 급끼어들기 시도 승용차, 우측 우산 보행자, 그리고 상단 차내 룸미러 속 손잡이를 잡지 않은 입석 승객을 함께 파악해야 합니다."
      }
    ],
    "truck": [
      {
        "id": "truck_q1",
        "no": 1,
        "type": "reaction",
        "title": "[위험물 낙하] 고속도로 선행 화물차 철재 파이프·적재물 연쇄 낙하",
        "env": {
          "weather": "day",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 85
        },
        "durationSec": 5.5,
        "onsetSec": 1.6,
        "hazardZone": "front",
        "riskType": "latent",
        "cueActor": {
          "kind": "falling_cargo",
          "preX": 0.55,
          "preY": 0.48,
          "postX": 0.54,
          "postY": 0.66,
          "label": "선행 화물차 적재함에서 도로로 떨어지는 대형 박스",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "cargo_truck_ahead",
            "x": 0.55,
            "y": 0.46
          },
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          }
        ],
        "explanation": "결속 불량 화물차에서 철재 파이프·타이어·박스가 아스팔트에 불꽃을 튀기며 튕겨 나올 때 급핸들을 꺾으면 대형 화물차 전복(롤오버)으로 이어집니다. 즉시 비상등 점등 및 직진 급감속이 원칙입니다.",
        "situation": "시속 85km/h · 고속도로 본선 선행 화물차 추종 주행 중",
        "precursor": "앞 화물차 적재함 위의 철재 파이프 다발과 나무 팔레트 박스가 결속이 풀려 좌우로 심하게 흔들리는 전조 징후가 먼저 보입니다."
      },
      {
        "id": "truck_q2",
        "no": 2,
        "type": "reaction",
        "title": "고속도로 우측 합류구간 승용차 사각지대 무리한 진입",
        "env": {
          "weather": "day",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 80
        },
        "durationSec": 5.7,
        "onsetSec": 1.9,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "merging_car_right",
          "preX": 0.83,
          "preY": 0.54,
          "postX": 0.62,
          "postY": 0.63,
          "label": "가속차로 끝단에서 화물차 우측 사각으로 급진입하는 승용차",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "car_ahead",
            "x": 0.53,
            "y": 0.43
          },
          {
            "kind": "mirror_moto_right",
            "x": 0.935,
            "y": 0.44
          }
        ],
        "explanation": "화물차 조수석 하단 사각지대(B필러~전륜 옆)는 승용차가 통째로 가려집니다. IC 합류 구간 통과 전 미리 우측 가속차로 차량 유무를 살피고 방어 감속해야 합니다.",
        "situation": "시속 80km/h · 고속도로 IC 우측 합류구간 통과 중",
        "precursor": "우측 합류 가속차로 끝단에서 승용차가 좌측 깜빡이를 켠 채 화물차 앞쪽으로 바짝 끼어들며 제동등이 점등됩니다."
      },
      {
        "id": "truck_q3",
        "no": 3,
        "type": "reaction",
        "title": "터널 진입 직후 암순응 구간 내 비상등 정체 후미 차량",
        "env": {
          "weather": "tunnel",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 80
        },
        "durationSec": 5.5,
        "onsetSec": 1.55,
        "hazardZone": "front",
        "riskType": "latent",
        "cueActor": {
          "kind": "tunnel_stopped_car",
          "preX": 0.55,
          "preY": 0.47,
          "postX": 0.55,
          "postY": 0.61,
          "label": "어두운 터널 내부에 비상등 켜고 완전 정지한 정체 꼬리 차량",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          }
        ],
        "explanation": "밝은 외부에서 터널로 진입할 때 약 2~3초간 시력이 급감(암순응)하며, 제동거리가 긴 적재 화물차는 터널 내 정체 후미 추돌 위험이 매우 큽니다. 진입 전 감속이 필수입니다.",
        "situation": "시속 80km/h · 고속도로 터널 진입 직후 암순응 구간",
        "precursor": "어두운 터널 안쪽 전방에 황색 유도등과 비상등을 점멸하며 완전히 멈춰 서 있는 정체 꼬리/사인카 차량이 시야에 급격히 가까워집니다."
      },
      {
        "id": "truck_q4",
        "no": 4,
        "type": "reaction",
        "title": "물류창고 출차 중 전방 언더미러 사각 작업자 진입",
        "env": {
          "weather": "day",
          "road": "urban",
          "turnSignal": "right",
          "speedKmh": 10
        },
        "durationSec": 5.6,
        "onsetSec": 1.85,
        "hazardZone": "mirror",
        "riskType": "latent",
        "cueActor": {
          "kind": "under_mirror_worker",
          "preX": 0.815,
          "preY": 0.29,
          "postX": 0.815,
          "postY": 0.29,
          "label": "전방 하단 사각거울(언더미러)에 나타난 범퍼 앞 보행 작업자",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "parked_suv_ped",
            "x": 0.33,
            "y": 0.52
          }
        ],
        "explanation": "고상 캡오버 화물차는 운전석 앞 유리만으로는 전방 1.5~2m 아래 보행자가 전혀 보이지 않습니다. 출발 직전 전방 언더미러 확인을 습관화해야 합니다.",
        "situation": "시속 10km/h · 물류현장 우회전 출발 중 (우측 깜빡이 ON)",
        "precursor": "높은 화물차 전면유리 너머로는 안 보이지만, 우측 상단 원형 전방 언더미러(사각거울) 안으로 작업자가 범퍼 바로 앞을 걸어 지나가는 모습이 보입니다."
      },
      {
        "id": "truck_q5",
        "no": 5,
        "type": "reaction",
        "title": "야간 고속도로 갓길 정차 고장차 앞에서 운전자 돌발 출현 (2차 사고)",
        "env": {
          "weather": "night",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 85
        },
        "durationSec": 5.7,
        "onsetSec": 2.05,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "shoulder_driver_step",
          "preX": 0.81,
          "preY": 0.55,
          "postX": 0.66,
          "postY": 0.63,
          "label": "갓길 정차 고장차 앞범퍼 너머 차로로 튀어나오는 운전자",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "shoulder_car",
            "x": 0.8,
            "y": 0.54
          },
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          }
        ],
        "explanation": "야간 고속도로 2차 사고 치사율은 일반 사고의 6배 이상입니다. 전방 갓길에 비상등이나 정차 차량이 보이면 즉시 좌측 여유 공간 확보 및 감속 대응을 해야 합니다.",
        "situation": "야간 시속 85km/h · 고속도로 본선 주행 중 우측 갓길 고장차 발견",
        "precursor": "우측 갓길에 비상등을 켜고 정차한 고장 승용차의 앞범퍼 너머로 안전삼각대·확인 작업을 하던 운전자가 차로 쪽으로 갑자기 걸어 나옵니다."
      },
      {
        "id": "truck_q6",
        "no": 6,
        "type": "hotspot",
        "title": "고속도로 IC 분기점 급차로 변경 및 갓길 복합 위험",
        "env": {
          "weather": "day",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 80
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.4,
            "y": 0.56,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "cutin_sedan",
            "label": "출구를 놓쳐 1차로에서 대각선 급진입하는 승용차"
          },
          {
            "id": "h2",
            "x": 0.58,
            "y": 0.44,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "bus_stopped_ahead",
            "label": "IC 출구 램프 본선까지 이어진 정체 후미 차량"
          },
          {
            "id": "h3",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_car_right_shoulder",
            "label": "우측 사이드미러 속 갓길 불법 추월 차량"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_truck_left",
            "label": "좌측 사이드미러 밀착 주행 대형트럭 (급회피 불가)"
          }
        ],
        "explanation": "IC 분기점 앞 500m는 급끼어들기와 램프 정체가 동시에 발생합니다. 좌측 차로에 대형트럭이 나란히 있으면 급핸들 회피도 불가능하므로 사전 감속만이 유일한 해법입니다.",
        "situation": "시속 80km/h · 고속도로 IC 출구 분기점 통과 중",
        "precursor": "출구 정체 행렬(전방)을 뒤늦게 본 1차로 승용차의 대각선 칼치기, 우측 미러 갓길 추월차, 좌측 미러 대형트럭 병행으로 급핸들 회피가 불가능한 상황입니다."
      },
      {
        "id": "truck_q7",
        "no": 7,
        "type": "hotspot",
        "title": "도심 교차로 우회전 대형화물차 4대 사각지대 탐색",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 15
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.815,
            "y": 0.29,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "under_mirror_child",
            "label": "전방 언더미러 속 범퍼 바로 앞 보행자"
          },
          {
            "id": "h2",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러 하단 사각 자전거/이륜차"
          },
          {
            "id": "h3",
            "x": 0.72,
            "y": 0.56,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "child_chasing",
            "label": "점멸 신호에 뛰어 건너오는 우측 횡단보도 학생"
          },
          {
            "id": "h4",
            "x": 0.37,
            "y": 0.5,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "uturn_car",
            "label": "교차로 내 회전 반경 침범 대향 좌회전 차량"
          }
        ],
        "explanation": "대형화물차 우회전 사망사고의 대다수는 전방 언더미러와 우측 보조미러 미확인에서 비롯됩니다. 정지선 일시정지 후 거울 2개를 교차 확인하세요.",
        "situation": "시속 15km/h · 도심 교차로 우회전 진입 중 (우측 깜빡이 ON)",
        "precursor": "전방 언더미러 속 범퍼 앞 보행자, 우측 사이드미러 이륜차, 횡단보도 뛰어오는 학생, 좌측 회전반경 침범 대향차량 등 대형차 4대 사각을 모두 점검해야 합니다."
      },
      {
        "id": "truck_q8",
        "no": 8,
        "type": "hotspot",
        "title": "빗길 내리막 지방도 커브·공사구간 복합 위험",
        "env": {
          "weather": "rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 60
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.62,
            "y": 0.53,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "road_cones",
            "label": "우측 차로를 막고 있는 공사 라바콘 및 중장비"
          },
          {
            "id": "h2",
            "x": 0.69,
            "y": 0.5,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_curb",
            "label": "공사 표지판 뒤에 일부 가려진 수신호 작업자"
          },
          {
            "id": "h3",
            "x": 0.4,
            "y": 0.48,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "uturn_car",
            "label": "대향차선 중앙선 침범 과속 진입 차량"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_car_left_close",
            "label": "좌측 사이드미러 속 무리하게 추월 중인 SUV"
          }
        ],
        "explanation": "빗길 내리막에서 공사구간을 피해 급히 좌측으로 차로를 틀면 추월 중인 후측방 차량과 충돌하거나 잭나이프 현상이 발생합니다. 배기브레이크·저단 감속이 우선입니다.",
        "situation": "빗길 시속 60km/h · 우천 도로 공사구간 접근 중",
        "precursor": "전방 우측 차로를 막은 주황색 라바콘과 수신호 작업자, 중앙선을 넘어오는 대향 차량, 좌측 미러로 추월해 오는 차량이 맞물려 사전 감속이 필수입니다."
      },
      {
        "id": "truck_q9",
        "no": 9,
        "type": "hotspot",
        "title": "전통시장·상가 하역구간 서행 주행 중 위험 탐색",
        "env": {
          "weather": "day",
          "road": "alley",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.35,
            "y": 0.55,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "latent",
            "actor": "truck_hidden_ped",
            "label": "좌측 개방된 탑차 뒷문 옆 하역 작업자"
          },
          {
            "id": "h2",
            "x": 0.74,
            "y": 0.59,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "handcart_vendor",
            "label": "차도 가장자리로 손수레를 끌고 나오는 상인"
          },
          {
            "id": "h3",
            "x": 0.55,
            "y": 0.48,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "reversing_car",
            "label": "전방 후진등(흰색 등)이 켜진 채 출차 준비 중인 차량"
          }
        ],
        "explanation": "상가 밀집 구간에서는 정차 차량의 흰색 후진등 점등 여부와 탑차 문 열림 반경을 미리 읽어야 접촉 사고를 예방할 수 있습니다.",
        "situation": "시속 25km/h · 상가·전통시장 하역 혼잡 도로 서행 중",
        "precursor": "전방 정차 차량의 하얀색 후진등 점등(출차 징후), 우측 차도로 손수레(리어카)를 밀고 나오는 상인, 좌측 탑차 뒤 하역 작업자의 움직임을 읽어야 합니다."
      },
      {
        "id": "truck_q10",
        "no": 10,
        "type": "hotspot",
        "title": "야간 외곽 국도 저속 농기계 및 갓길 보행자 탐색",
        "env": {
          "weather": "night",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 65
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.56,
            "y": 0.5,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "slow_tractor",
            "label": "후미등이 흐릿한 전방 초저속 농기계(경운기)"
          },
          {
            "id": "h2",
            "x": 0.77,
            "y": 0.59,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "dark_ped_shoulder",
            "label": "우측 갓길 어두운 옷 보행자"
          },
          {
            "id": "h3",
            "x": 0.29,
            "y": 0.49,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "alley_headlight",
            "label": "좌측 농로/진입로에서 본선으로 나오는 전조등"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_rear",
            "label": "후방에서 고속으로 따라붙는 후속 차량"
          }
        ],
        "explanation": "야간 국도의 미등 불량 농기계는 시속 15km 미만으로 주행해 발견했을 때는 이미 제동거리가 부족합니다. 원거리 반사판·실루엣 변화에 즉시 감속해야 합니다.",
        "situation": "야간 시속 65km/h · 외곽 국도 직진 주행 중",
        "precursor": "전방의 반사판 달린 초저속 경운기(농기계), 우측 갓길 어두운 복장 보행자, 좌측 농로에서 나오는 전조등, 룸미러 속 고속 추종 차량이 동시에 존재합니다."
      }
    ],
    "taxi": [
      {
        "id": "taxi_q1",
        "no": 1,
        "type": "reaction",
        "title": "승차 손님 발견 후 우측 차로 변경 중 이륜차 사각 출현",
        "env": {
          "weather": "day",
          "road": "urban",
          "turnSignal": "right",
          "speedKmh": 45
        },
        "durationSec": 5.5,
        "onsetSec": 1.55,
        "hazardZone": "mirror",
        "riskType": "latent",
        "cueActor": {
          "kind": "mirror_moto_right",
          "preX": 0.935,
          "preY": 0.44,
          "postX": 0.935,
          "postY": 0.44,
          "label": "우측 사이드미러로 빠르게 진입하는 오토바이",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "ped_waving",
            "x": 0.79,
            "y": 0.52
          },
          {
            "kind": "car_ahead",
            "x": 0.54,
            "y": 0.45
          }
        ],
        "explanation": "택시 사고 유형 1위 중 하나가 보도 위 손님에게 시선이 고정된 채 급차로 변경을 하다가 우측 후방 이륜차·차량과 충돌하는 사고입니다. 손님 발견 후 미러 확인이 먼저입니다.",
        "situation": "시속 45km/h · 우측 보도 손님 발견 후 우측 차로 변경 중 (우측 깜빡이 ON)",
        "precursor": "보도에서 손 흔드는 승객에게 시선이 쏠리기 쉽지만, 우측 사이드미러를 보면 뒤쪽에서 밝은 전조등을 켠 배달 오토바이가 빠르게 접근 중입니다."
      },
      {
        "id": "taxi_q2",
        "no": 2,
        "type": "reaction",
        "title": "[난폭 좌회전] 교차로 딜레마존 맞은편 중앙선 침범 돌발 좌회전",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "none",
          "speedKmh": 50
        },
        "durationSec": 5.6,
        "onsetSec": 1.8,
        "hazardZone": "left_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "oncoming_left_turn",
          "preX": 0.42,
          "preY": 0.49,
          "postX": 0.54,
          "postY": 0.61,
          "label": "황색신호 변환 순간 맞은편에서 급좌회전하는 차량",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "yellow_signal",
            "x": 0.54,
            "y": 0.22
          },
          {
            "kind": "ped_curb",
            "x": 0.78,
            "y": 0.55
          }
        ],
        "explanation": "황색신호 딜레마존에서 가속 진입하면 맞은편에서 신호 끝물에 급회전하는 차량과 치명적인 정측면(T-Bone) 충돌이 발생합니다.",
        "situation": "시속 50km/h · 도심 사거리 교차로 직진 진입 중 (전방 황색신호)",
        "precursor": "상단 신호등이 황색으로 켜진 딜레마존에서 맞은편 대향 차량이 우측(내 기준) 깜빡이를 켜고 중앙선을 넘어 급좌회전을 시작하려는 전조가 보입니다."
      },
      {
        "id": "taxi_q3",
        "no": 3,
        "type": "reaction",
        "title": "심야 유흥가 정차 차량 운전석 문 열림 (개문사고/도어링)",
        "env": {
          "weather": "night",
          "road": "alley",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "durationSec": 5.5,
        "onsetSec": 1.7,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "door_opening_car",
          "preX": 0.74,
          "preY": 0.58,
          "postX": 0.66,
          "postY": 0.6,
          "label": "우측 정차 승용차에서 갑자기 열리는 운전석 문",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "car_oncoming",
            "x": 0.38,
            "y": 0.47
          },
          {
            "kind": "mirror_car_rear",
            "x": 0.5,
            "y": 0.085
          }
        ],
        "explanation": "실내등이나 브레이크등이 켜진 정차 차량은 언제든 문이 열릴 수 있습니다. 최소 1m 이상 측면 안전거리를 띄우거나 서행 통과해야 개문사고를 막을 수 있습니다.",
        "situation": "야간 시속 30km/h · 심야 상가·유흥가 도로 통과 중",
        "precursor": "우측에 정차한 승용차의 브레이크등과 비상등이 켜져 하차 준비 중임을 알리고, 운전석 문틈이 살짝 들썩이다가 차로 쪽으로 확 열립니다."
      },
      {
        "id": "taxi_q4",
        "no": 4,
        "type": "reaction",
        "title": "야간 빗길 난반사 구간 중앙분리대 무단횡단 보행자",
        "env": {
          "weather": "night_rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 50
        },
        "durationSec": 5.7,
        "onsetSec": 2.15,
        "hazardZone": "left_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "jaywalker_left",
          "preX": 0.35,
          "preY": 0.54,
          "postX": 0.52,
          "postY": 0.63,
          "label": "야간 빗길 대향 전조등 불빛 사이로 뛰어드는 검은 옷 보행자",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "car_oncoming",
            "x": 0.39,
            "y": 0.46
          }
        ],
        "explanation": "야간 빗길에는 젖은 노면 난반사와 맞은편 전조등 눈부심(현혹)으로 좌측 무단횡단자가 직전까지 보이지 않습니다. 유흥가·역세권 야간 빗길은 규정속도보다 20% 이상 감속하세요.",
        "situation": "야간 빗길 시속 50km/h · 도심 간선도로 주행 중",
        "precursor": "젖은 아스팔트 난반사와 맞은편 차량 전조등 불빛 너머 좌측 차선에서 어두운 옷을 입은 보행자가 상체를 숙인 전력질주 자세로 뛰어듭니다."
      },
      {
        "id": "taxi_q5",
        "no": 5,
        "type": "reaction",
        "title": "아파트 단지 출구 우회전 중 우측 A필러 전동킥보드 출현",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 15
        },
        "durationSec": 5.5,
        "onsetSec": 1.55,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "kickboard_right_cross",
          "preX": 0.84,
          "preY": 0.57,
          "postX": 0.61,
          "postY": 0.64,
          "label": "우측 A필러 사각에서 인도를 타고 빠르게 진입하는 전동킥보드",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "crosswalk",
            "x": 0.56,
            "y": 0.6
          },
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          }
        ],
        "explanation": "전동킥보드(PM)는 보행자보다 4~5배 빠른 속도로 보도에서 횡단보도로 직진 진입하며 A필러 뒤에 숨겨지기 쉽습니다. 고개를 앞뒤로 움직여(헤드체크) 사각을 해소하세요.",
        "situation": "시속 15km/h · 단지/골목 출구에서 대로변 우회전 진입 중 (우측 깜빡이 ON)",
        "precursor": "전방 횡단보도 우측 보도 방향(우측 A필러 부근)에서 전동킥보드가 속도를 줄이지 않고 횡단보도로 미끄러지듯 진입해 들어옵니다."
      },
      {
        "id": "taxi_q6",
        "no": 6,
        "type": "hotspot",
        "title": "[교통위험학] 앞 택시 급정지 시 전방·대향차·룸미러 후속차 3중 위험 예측",
        "env": {
          "weather": "day",
          "road": "urban",
          "turnSignal": "right",
          "speedKmh": 15
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러로 차와 보도 사이를 파고드는 배달 오토바이"
          },
          {
            "id": "h2",
            "x": 0.77,
            "y": 0.58,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "kickboard_dark",
            "label": "하차 예정 보도 가장자리 주행 중인 전동킥보드"
          },
          {
            "id": "h3",
            "x": 0.57,
            "y": 0.47,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "bus_front_ped",
            "label": "전방 정차 시내버스 앞에서 고개 내미는 무단횡단자"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_left",
            "label": "좌측 사이드미러 속 고속 통과 차량"
          }
        ],
        "explanation": "교통위험학 대표 시나리오: ①급정거하는 선행 차량(위험A)만 보고 좌측으로 핸들을 꺾으면 맞은편 대향차(위험B)와 정면충돌하고, 무작정 급제동하면 룸미러 속 근접 추종차(위험C)와 추돌합니다.",
        "situation": "시속 15km/h · 보도 승하차 정차 접근 중 (우측 깜빡이 ON)",
        "precursor": "우측 미러로 파고드는 오토바이, 보도 가장자리 킥보드, 전방 정차 버스 앞에서 고개 내미는 무단횡단자, 좌측 미러 통과 차량을 입체적으로 탐색해야 합니다."
      },
      {
        "id": "taxi_q7",
        "no": 7,
        "type": "hotspot",
        "title": "심야 먹자골목·유흥가 복합 위험 탐색",
        "env": {
          "weather": "night",
          "road": "alley",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.73,
            "y": 0.6,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "drunk_ped",
            "label": "차도 가장자리에 비틀거리며 앉아/서 있는 취객"
          },
          {
            "id": "h2",
            "x": 0.36,
            "y": 0.55,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "latent",
            "actor": "open_door_taxi",
            "label": "좌측 정차 차량의 반쯤 열린 뒷문(도어링 위험)"
          },
          {
            "id": "h3",
            "x": 0.56,
            "y": 0.48,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "cyclist_cross",
            "label": "골목 사거리에서 전조등 없이 가로지르는 자전거"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_rear",
            "label": "룸미러 속 경음기/상향등으로 재촉하는 밀착 뒤차"
          }
        ],
        "explanation": "심야 유흥가에서는 뒤차의 재촉에 흔들리지 말고 노면 위 스텔스 취객(누워 있거나 쪼그려 앉은 보행자)과 정차 차량 문 열림을 최우선 경계해야 합니다.",
        "situation": "야간 시속 25km/h · 심야 먹자골목 서행 주행 중",
        "precursor": "우측 차도 가장자리에서 비틀거리는 취객, 좌측 정차 택시의 열린 문(도어링), 전방 골목을 가로지르는 자전거, 룸미러 속 밀착 뒤차가 핵심 위험입니다."
      },
      {
        "id": "taxi_q8",
        "no": 8,
        "type": "hotspot",
        "title": "역세권 환승센터·호출 승차 구간 혼잡 위험 탐색",
        "env": {
          "weather": "day",
          "road": "bus_stop",
          "turnSignal": "right",
          "speedKmh": 25
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.78,
            "y": 0.57,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "ped_phone",
            "label": "호출 앱 화면만 보며 차도로 내려오는 승객"
          },
          {
            "id": "h2",
            "x": 0.4,
            "y": 0.52,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "cutin_sedan",
            "label": "2차로에서 손님 앞으로 대각선 급끼어들기 하는 경쟁 택시"
          },
          {
            "id": "h3",
            "x": 0.65,
            "y": 0.63,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "luggage_ped",
            "label": "차선 안쪽에 놓인 대형 여행용 캐리어와 보행자"
          },
          {
            "id": "h4",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_truck_left",
            "label": "좌측 차로 고속 직진 중인 시내버스"
          }
        ],
        "explanation": "호출 승객을 태울 때 내 차 번호판만 찾으며 차도로 걸어 나오는 승객과, 좌측에서 동시에 진입하는 다른 택시의 동선을 함께 살펴야 합니다.",
        "situation": "시속 25km/h · 역세권 호출 승객 탑승지 진입 중 (우측 깜빡이 ON)",
        "precursor": "휴대폰만 보며 차도로 내려온 호출 승객, 차선 안쪽 빨간 여행용 캐리어, 좌측에서 손님 앞으로 급끼어드는 차량, 좌측 미러 대형차가 동시에 겹칩니다."
      },
      {
        "id": "taxi_q9",
        "no": 9,
        "type": "hotspot",
        "title": "도심 사거리 딜레마존 및 우회전 교차 위험 탐색",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 35
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.48,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "황색신호에 정지선 앞에서 급제동한 선행 차량"
          },
          {
            "id": "h2",
            "x": 0.74,
            "y": 0.57,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "child_chasing",
            "label": "우측 횡단보도로 뛰어 진입하는 어린이"
          },
          {
            "id": "h3",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러 속 우회전 안쪽 추월 이륜차"
          },
          {
            "id": "h4",
            "x": 0.39,
            "y": 0.49,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "uturn_car",
            "label": "교차로 한가운데 꼬리물기 정체 중인 좌회전 차량"
          }
        ],
        "explanation": "선행 차량이 황색신호에 통과할 것이라 예단하고 가속하면 급제동 추돌로 이어집니다. 교차로 진입 전 브레이크 위에 발을 옮기는 커버 브레이킹이 핵심입니다.",
        "situation": "시속 35km/h · 도심 사거리 교차로 우회전 접근 중 (우측 깜빡이 ON)",
        "precursor": "정지선 앞 브레이크등 켜고 선 앞차, 우측 횡단보도로 뛰어드는 어린이, 우측 미러 안쪽 파고드는 오토바이, 교차로 좌측 꼬리물기 차량을 확인해야 합니다."
      },
      {
        "id": "taxi_q10",
        "no": 10,
        "type": "hotspot",
        "title": "우천 시 도심 상가도로 주행 중 잠재 위험 탐색",
        "env": {
          "weather": "rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 40
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.57,
            "y": 0.64,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "pothole_puddle",
            "label": "차로 중앙 깊은 물웅덩이·포트홀 (수막/타이어 파손 위험)"
          },
          {
            "id": "h2",
            "x": 0.63,
            "y": 0.5,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "bus_front_ped",
            "label": "전방 정차 버스 앞 사각에서 나오는 우산 보행자"
          },
          {
            "id": "h3",
            "x": 0.8,
            "y": 0.52,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "alley_headlight",
            "label": "우측 상가 주차장 출구에서 전면 돌출 중인 차량"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_rear",
            "label": "젖은 노면에서 바짝 붙어 오는 후방 차량"
          }
        ],
        "explanation": "빗길 물웅덩이를 급핸들로 피하면 인접 차로 충돌이나 수막 미끄러짐이 발생합니다. 원거리 노면 스캔과 감속 통과가 안전합니다.",
        "situation": "빗길 시속 40km/h · 우천 상가도로 직진 주행 중",
        "precursor": "내 차로 바닥의 깊은 물웅덩이·포트홀, 정차 버스 앞에서 나오는 보행자, 우측 주차장 출구에서 코를 내미는 차량, 룸미러 근접 뒤차를 함께 살펴야 합니다."
      }
    ],
    "general": [
      {
        "id": "gen_q1",
        "no": 1,
        "type": "reaction",
        "title": "[교통위험학] 마주 오는 정체 차로 사이 보행자·자전거 돌발 진입",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "durationSec": 5.5,
        "onsetSec": 1.6,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "ped_phone",
          "preX": 0.82,
          "preY": 0.57,
          "postX": 0.62,
          "postY": 0.64,
          "label": "우회전 횡단보도 우측에서 뛰어 들어오는 보행자",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "crosswalk",
            "x": 0.56,
            "y": 0.59
          },
          {
            "kind": "car_oncoming",
            "x": 0.4,
            "y": 0.46
          }
        ],
        "explanation": "반대편 차로가 정체 중일 때 차들 사이 빈틈에서 보행자나 이륜차가 불쑥 튀어나오는 일명 스텔스 충돌 위험 구간입니다.",
        "situation": "시속 20km/h · 교차로 우회전 횡단보도 진입 중 (우측 깜빡이 ON)",
        "precursor": "전방 횡단보도 우측 보도에서 스마트폰에 시선이 팔린 보행자가 좌우를 보지 않고 차도 쪽으로 걸음을 내딛고 있습니다."
      },
      {
        "id": "gen_q2",
        "no": 2,
        "type": "reaction",
        "title": "이면도로 주차 차량 사이 어린이 돌발 출현",
        "env": {
          "weather": "day",
          "road": "alley",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "durationSec": 5.6,
        "onsetSec": 1.85,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.77,
          "preY": 0.54,
          "postX": 0.55,
          "postY": 0.64,
          "label": "주차된 SUV 사이에서 차도로 뛰어나오는 어린이",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.77,
            "y": 0.55
          },
          {
            "kind": "parked_suv_ped",
            "x": 0.31,
            "y": 0.49
          }
        ],
        "explanation": "주거지 이면도로의 주차 차량 사이는 어린이 키보다 높아 운전석에서 전혀 보이지 않습니다. 시속 20km 이하 서행과 브레이크 대기 자세가 필수입니다.",
        "situation": "시속 25km/h · 주거지 양측 주차 이면도로 통과 중",
        "precursor": "우측에 정차된 노란 승합차(비상등 점멸)로 인해 시야가 가려져 있으며, 차체 앞쪽 바닥 그림자와 함께 어린이가 상체를 숙여 뛰어나옵니다."
      },
      {
        "id": "gen_q3",
        "no": 3,
        "type": "reaction",
        "title": "[위험물·다중추돌] 고속도로 칼치기 차량 이탈 직후 정지 공사차·낙하물 출현",
        "env": {
          "weather": "day",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 95
        },
        "durationSec": 5.7,
        "onsetSec": 2,
        "hazardZone": "front",
        "riskType": "latent",
        "cueActor": {
          "kind": "tunnel_stopped_car",
          "preX": 0.55,
          "preY": 0.48,
          "postX": 0.55,
          "postY": 0.62,
          "label": "앞차가 빠진 직후 드러난 차로 통제 사인카·라바콘",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "mirror_car_left",
            "x": 0.065,
            "y": 0.44
          }
        ],
        "explanation": "선행 차량이 급차로 변경으로 빠진 자리에는 사고 정지차량이나 대형 낙하물이 있는 경우가 많습니다. 앞차만 믿고 바짝 추종하면 피할 시간이 전혀 없습니다.",
        "situation": "시속 95km/h · 고속도로 본선 고속 주행 중",
        "precursor": "전방 차로 한가운데 황색 경광등·화살표 유도판을 켠 도로 통제 사인카가 정지해 있어 빠른 인지와 직진 감속이 필요한 상황입니다."
      },
      {
        "id": "gen_q4",
        "no": 4,
        "type": "reaction",
        "title": "[교통위험학] 우측 승객 손짓 보고 앞 택시 방향지시등 없이 급정거",
        "situation": "시속 45km/h · 도심 2차로 선행 택시 추종 주행 중",
        "precursor": "우측 보도 끝에서 승객이 팔을 높이 흔들며 택시를 부르는 모습이 먼저 보이고, 직후 선행 택시가 우측으로 살짝 쏠리며 브레이크등이 강하게 점등됩니다.",
        "env": {
          "weather": "day",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 45
        },
        "durationSec": 5.5,
        "onsetSec": 1.65,
        "hazardZone": "front",
        "riskType": "visible",
        "cueActor": {
          "kind": "taxi_brake_ahead",
          "preX": 0.55,
          "preY": 0.51,
          "postX": 0.55,
          "postY": 0.63,
          "label": "우측 보도 손님을 보고 차로 한가운데서 급제동하는 앞 택시",
          "burstSec": 0.46
        },
        "ambient": [
          {
            "kind": "ped_waving",
            "x": 0.78,
            "y": 0.53
          },
          {
            "kind": "mirror_car_rear",
            "x": 0.5,
            "y": 0.085
          }
        ],
        "explanation": "도심에서 앞서가는 빈 택시와 우측 보도에서 손을 흔드는 승객이 함께 보이면, 택시는 예고 없이 급정거합니다. 브레이크등이 켜진 뒤 반응하지 말고 손님을 본 순간 미리 발을 브레이크로 옮기세요."
      },
      {
        "id": "gen_q5",
        "no": 5,
        "type": "reaction",
        "title": "야간 빗길 횡단보도 어두운 우산 보행자 출현",
        "env": {
          "weather": "night_rain",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 45
        },
        "durationSec": 5.7,
        "onsetSec": 2.1,
        "hazardZone": "front",
        "riskType": "latent",
        "cueActor": {
          "kind": "jaywalker_left",
          "preX": 0.42,
          "preY": 0.54,
          "postX": 0.54,
          "postY": 0.63,
          "label": "신호 없는 야간 빗길 횡단보도에 진입한 보행자",
          "burstSec": 0.48
        },
        "ambient": [
          {
            "kind": "crosswalk",
            "x": 0.55,
            "y": 0.6
          }
        ],
        "explanation": "야간 빗길 정지거리는 마른 노면 대비 최대 1.8~2배 길어지며 시인성은 절반 이하로 떨어집니다. 비신호 횡단보도 앞에서는 반드시 감속해야 합니다.",
        "situation": "야간 빗길 시속 45km/h · 신호 없는 도심 횡단보도 접근 중",
        "precursor": "젖은 노면과 어두운 시야 속 전방 횡단보도 좌측에서 어두운 복장의 보행자가 빠른 걸음으로 내 차로를 향해 건너오고 있습니다."
      },
      {
        "id": "gen_q6",
        "no": 6,
        "type": "hotspot",
        "title": "도심 교차로 우회전 및 개인형 이동장치(PM) 복합 탐색",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.75,
            "y": 0.58,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "ped_phone",
            "label": "우측 횡단보도 진입 직전 스마트폰 보행자"
          },
          {
            "id": "h2",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_kickboard_right",
            "label": "우측 사이드미러 속 갓길 직진 전동킥보드"
          },
          {
            "id": "h3",
            "x": 0.41,
            "y": 0.49,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "uturn_car",
            "label": "합류 차로로 다가오는 좌측 직진/유턴 차량"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_rear",
            "label": "룸미러 속 정지거리 없이 바짝 붙은 뒤차"
          }
        ],
        "explanation": "우회전 일시정지 시 내 차 뒤를 바짝 따르는 후속 차량 추돌을 막으려면 미리 브레이크등을 여러 번 점멸(예고 제동)하며 부드럽게 정지해야 합니다.",
        "situation": "시속 20km/h · 교차로 우회전 진행 중 (우측 깜빡이 ON)",
        "precursor": "우측 횡단보도 앞 스마트폰 보행자, 우측 미러 전동킥보드, 좌측에서 합류하는 차량, 룸미러 속 바짝 붙은 뒤차(급정지 추돌 위험) 4곳을 탐색합니다."
      },
      {
        "id": "gen_q7",
        "no": 7,
        "type": "hotspot",
        "title": "어린이보호구역·주거지 이면도로 잠재 위험 탐색",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.62,
            "y": 0.64,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "rolling_ball",
            "label": "차도 중앙으로 굴러나온 공"
          },
          {
            "id": "h2",
            "x": 0.77,
            "y": 0.57,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "child_chasing",
            "label": "정차 차량 뒤에서 공을 쫓아 나오려는 어린이"
          },
          {
            "id": "h3",
            "x": 0.35,
            "y": 0.55,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "latent",
            "actor": "open_door_taxi",
            "label": "좌측 주차 차량의 열리는 운전석 문"
          }
        ],
        "explanation": "전기차·하이브리드 저속 주행 시 엔진음이 작아 보행자와 어린이가 차량 접근을 모릅니다. 이면도로에서는 잠재 단서(공, 차 문 틈, 차량 바퀴 움직임)를 먼저 읽어야 합니다.",
        "situation": "시속 25km/h · 스쿨존 겸 주거지 도로 서행 주행 중",
        "precursor": "차도로 굴러나오는 축구공(현존 단서)과 그 뒤에서 튀어나오려는 어린이(잠재 위험), 좌측 정차 차량의 열리는 운전석 문이 동시에 나타납니다."
      },
      {
        "id": "gen_q8",
        "no": 8,
        "type": "hotspot",
        "title": "고속도로 합류 및 전방 정체 구간 360도 위험 탐색",
        "env": {
          "weather": "day",
          "road": "highway",
          "turnSignal": "none",
          "speedKmh": 85
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.47,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "전방 비상등 점멸 및 급감속 중인 차량"
          },
          {
            "id": "h2",
            "x": 0.79,
            "y": 0.56,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "merging_car_right",
            "label": "우측 합류차로에서 본선으로 진입 중인 차량"
          },
          {
            "id": "h3",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_truck_left",
            "label": "좌측 사이드미러 속 고속 주행 대형 화물차"
          },
          {
            "id": "h4",
            "x": 0.5,
            "y": 0.085,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "visible",
            "actor": "mirror_car_rear",
            "label": "룸미러 속 근접 추종 승용차"
          }
        ],
        "explanation": "고속도로에서 전방 급정체를 만났을 때 즉시 비상등을 켜서 뒤차에 알리는 것만으로도 연쇄 추돌 사고를 크게 줄일 수 있습니다.",
        "situation": "시속 85km/h · 고속도로 본선 합류·정체 구간 주행 중",
        "precursor": "전방 비상등 급감속 차량, 우측 합류차로 진입 차량, 좌측 미러 대형 화물차, 룸미러 근접 뒤차까지 360도 방어 인지가 필요한 상황입니다."
      },
      {
        "id": "gen_q9",
        "no": 9,
        "type": "hotspot",
        "title": "야간 상가 밀집 도로 보행자·이륜차 위험 탐색",
        "env": {
          "weather": "night",
          "road": "urban",
          "turnSignal": "none",
          "speedKmh": 35
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.36,
            "y": 0.56,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "latent",
            "actor": "truck_hidden_ped",
            "label": "좌측 정차 탑차 뒤 무단횡단 보행자"
          },
          {
            "id": "h2",
            "x": 0.935,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러 속 전조등 끈 배달 스쿠터"
          },
          {
            "id": "h3",
            "x": 0.56,
            "y": 0.49,
            "r": 0.108,
            "zone": "front",
            "riskType": "visible",
            "actor": "reversing_car",
            "label": "전방 노상주차 구획에서 후진 출차 중인 차량"
          },
          {
            "id": "h4",
            "x": 0.77,
            "y": 0.59,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "kickboard_dark",
            "label": "우측 차도 가장자리 2인 탑승 전동킥보드"
          }
        ],
        "explanation": "야간 상가 도로에서는 네온사인과 간판 불빛에 자동차 등화류와 보행자 윤곽이 묻힙니다. 전방 1곳에 시선을 고정하지 말고 미러와 노면 가장자리를 순환 스캔하세요.",
        "situation": "야간 시속 35km/h · 야간 상가 밀집 도로 주행 중",
        "precursor": "좌측 탑차 뒤 무단횡단 보행자, 우측 미러 배달 오토바이, 전방 흰색 후진등을 켜고 출차하는 차량, 우측 차도 가장자리 전동킥보드를 찾아야 합니다."
      },
      {
        "id": "gen_q10",
        "no": 10,
        "type": "hotspot",
        "title": "빗길 도로 공사구간 및 정류장 주변 복합 위험 탐색",
        "env": {
          "weather": "rain",
          "road": "bus_stop",
          "turnSignal": "left",
          "speedKmh": 40
        },
        "timeLimitSec": 25,
        "hazards": [
          {
            "id": "h1",
            "x": 0.63,
            "y": 0.5,
            "r": 0.108,
            "zone": "front",
            "riskType": "latent",
            "actor": "bus_front_ped",
            "label": "정차 시내버스 앞으로 뛰어 나오는 우산 보행자"
          },
          {
            "id": "h2",
            "x": 0.76,
            "y": 0.59,
            "r": 0.108,
            "zone": "right_blind",
            "riskType": "visible",
            "actor": "road_cones",
            "label": "우측 배수로 보수 공사 라바콘"
          },
          {
            "id": "h3",
            "x": 0.065,
            "y": 0.44,
            "r": 0.108,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_car_left_close",
            "label": "차로 변경하려는 좌측 사이드미러 사각 근접 차량"
          },
          {
            "id": "h4",
            "x": 0.39,
            "y": 0.48,
            "r": 0.108,
            "zone": "left_blind",
            "riskType": "visible",
            "actor": "car_oncoming",
            "label": "중앙선 가까이 물보라를 일으키며 마주 오는 차량"
          }
        ],
        "explanation": "앞을 가린 정차 버스를 추월하기 위해 좌측 차로로 변경할 때는 ①버스 앞 무단횡단자(우측 시야)와 ②좌측 미러 후측방 차량을 동시에 확인해야 합니다.",
        "situation": "빗길 시속 40km/h · 정차 버스를 피해 좌측 차로 변경 준비 중 (좌측 깜빡이 ON)",
        "precursor": "전방 정차 버스 앞에서 나오는 보행자, 우측 공사 라바콘, 차로 변경하려는 좌측 사이드미러 근접 차량, 중앙선 너머 대향 차량을 동시에 확인해야 합니다."
      }
    ]
  },
  "examples": {
    "bus": [
      {
        "id": "bus_ex1",
        "no": "예시 1",
        "isExample": true,
        "type": "reaction",
        "title": "[예시 1 · 인지반응] 스쿨존 정차 통학차량 앞 축구공 & 어린이 돌발 출현",
        "situation": "스쿨존 25km/h 서행 중 · 우측 통학차량 비상등 정차",
        "precursor": "① 암적색 어린이보호구역 노면과 우측 노란 통학차량의 비상등 점멸 확인 → ② 차체 앞쪽 바닥으로 축구공이 먼저 굴러나오며 노란 가방을 멘 어린이가 몸을 숙인 채 튀어나올 준비를 함",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 25
        },
        "durationSec": 5.8,
        "onsetSec": 1.85,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.75,
          "preY": 0.54,
          "postX": 0.55,
          "postY": 0.64,
          "label": "정차 통학차량 앞 사각에서 공을 쫓아 차도로 전력질주하는 어린이",
          "burstSec": 0.52
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.76,
            "y": 0.55
          },
          {
            "kind": "rolling_ball",
            "x": 0.63,
            "y": 0.61
          }
        ],
        "explanation": "[체험·설명 포인트] 정차한 노란 통학차량 비상등과 바닥의 공이 바로 사고를 미리 읽는 전조 단서입니다. 어린이가 차체 앞 사각에서 뛰어나오기 시작할 때 아래 빨간 [즉시 브레이크] 버튼(또는 화면)을 누르면 반응속도와 제동 성공 여부가 측정됩니다."
      },
      {
        "id": "bus_ex2",
        "no": "예시 2",
        "isExample": true,
        "type": "hotspot",
        "title": "[예시 2 · 위치탐색] 교차로 우회전 진입 시 전방·우측보도·사이드미러 3중 위험 찾기",
        "situation": "교차로 20km/h 우회전 진입 중 (우측 깜빡이 작동)",
        "precursor": "① 전방 정지선 앞 선행 차량의 빨간 브레이크등 점등 → ② 우측 횡단보도 연석에서 고개 숙인 스마트폰 보행자 이동 → ③ 우측 사이드미러(대형차는 언더미러 포함) 속 틈새로 빠르게 파고드는 오토바이",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "timeLimitSec": 28,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.5,
            "r": 0.11,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "전방 횡단보도 정지선 앞 급정지 차량 (브레이크등·비상등 점등)"
          },
          {
            "id": "h2",
            "x": 0.75,
            "y": 0.59,
            "r": 0.11,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_phone",
            "label": "스마트폰만 보며 우측 횡단보도로 발을 내딛는 보행자"
          },
          {
            "id": "h3",
            "x": 0.815,
            "y": 0.29,
            "r": 0.105,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "under_mirror_child",
            "label": "전방 언더미러(원형 사각거울)에 비친 범퍼 바로 앞 어린이"
          }
        ],
        "explanation": "[체험·설명 포인트] 6~10번 문항은 단순 전방 주시만으로는 풀 수 없도록 설계되었습니다. 전방 브레이크등(위험 A)뿐 아니라 우측 연석 보행자(위험 B), 그리고 사이드미러/언더미러 속 사각지대 위험(위험 C)까지 화면 위에 직접 손가락(마우스)으로 터치한 뒤 [위험 찾기 완료]를 누르시면 됩니다."
      }
    ],
    "truck": [
      {
        "id": "truck_ex1",
        "no": "예시 1",
        "isExample": true,
        "type": "reaction",
        "title": "[예시 1 · 인지반응] 스쿨존 정차 통학차량 앞 축구공 & 어린이 돌발 출현",
        "situation": "스쿨존 30km/h 서행 중 · 우측 통학차량 비상등 정차",
        "precursor": "① 암적색 어린이보호구역 노면과 우측 노란 통학차량의 비상등 점멸 확인 → ② 차체 앞쪽 바닥으로 축구공이 먼저 굴러나오며 노란 가방을 멘 어린이가 몸을 숙인 채 튀어나올 준비를 함",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "durationSec": 5.8,
        "onsetSec": 1.85,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.75,
          "preY": 0.54,
          "postX": 0.55,
          "postY": 0.64,
          "label": "정차 통학차량 앞 사각에서 공을 쫓아 차도로 전력질주하는 어린이",
          "burstSec": 0.52
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.76,
            "y": 0.55
          },
          {
            "kind": "rolling_ball",
            "x": 0.63,
            "y": 0.61
          }
        ],
        "explanation": "[체험·설명 포인트] 정차한 노란 통학차량 비상등과 바닥의 공이 바로 사고를 미리 읽는 전조 단서입니다. 어린이가 차체 앞 사각에서 뛰어나오기 시작할 때 아래 빨간 [즉시 브레이크] 버튼(또는 화면)을 누르면 반응속도와 제동 성공 여부가 측정됩니다."
      },
      {
        "id": "truck_ex2",
        "no": "예시 2",
        "isExample": true,
        "type": "hotspot",
        "title": "[예시 2 · 위치탐색] 교차로 우회전 진입 시 전방·우측보도·사이드미러 3중 위험 찾기",
        "situation": "교차로 20km/h 우회전 진입 중 (우측 깜빡이 작동)",
        "precursor": "① 전방 정지선 앞 선행 차량의 빨간 브레이크등 점등 → ② 우측 횡단보도 연석에서 고개 숙인 스마트폰 보행자 이동 → ③ 우측 사이드미러(대형차는 언더미러 포함) 속 틈새로 빠르게 파고드는 오토바이",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 20
        },
        "timeLimitSec": 28,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.5,
            "r": 0.11,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "전방 횡단보도 정지선 앞 급정지 차량 (브레이크등·비상등 점등)"
          },
          {
            "id": "h2",
            "x": 0.75,
            "y": 0.59,
            "r": 0.11,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_phone",
            "label": "스마트폰만 보며 우측 횡단보도로 발을 내딛는 보행자"
          },
          {
            "id": "h3",
            "x": 0.815,
            "y": 0.29,
            "r": 0.105,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "under_mirror_child",
            "label": "전방 언더미러(원형 사각거울)에 비친 범퍼 바로 앞 어린이"
          }
        ],
        "explanation": "[체험·설명 포인트] 6~10번 문항은 단순 전방 주시만으로는 풀 수 없도록 설계되었습니다. 전방 브레이크등(위험 A)뿐 아니라 우측 연석 보행자(위험 B), 그리고 사이드미러/언더미러 속 사각지대 위험(위험 C)까지 화면 위에 직접 손가락(마우스)으로 터치한 뒤 [위험 찾기 완료]를 누르시면 됩니다."
      }
    ],
    "taxi": [
      {
        "id": "taxi_ex1",
        "no": "예시 1",
        "isExample": true,
        "type": "reaction",
        "title": "[예시 1 · 인지반응] 스쿨존 정차 통학차량 앞 축구공 & 어린이 돌발 출현",
        "situation": "스쿨존 30km/h 서행 중 · 우측 통학차량 비상등 정차",
        "precursor": "① 암적색 어린이보호구역 노면과 우측 노란 통학차량의 비상등 점멸 확인 → ② 차체 앞쪽 바닥으로 축구공이 먼저 굴러나오며 노란 가방을 멘 어린이가 몸을 숙인 채 튀어나올 준비를 함",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "durationSec": 5.8,
        "onsetSec": 1.85,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.75,
          "preY": 0.54,
          "postX": 0.55,
          "postY": 0.64,
          "label": "정차 통학차량 앞 사각에서 공을 쫓아 차도로 전력질주하는 어린이",
          "burstSec": 0.52
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.76,
            "y": 0.55
          },
          {
            "kind": "rolling_ball",
            "x": 0.63,
            "y": 0.61
          }
        ],
        "explanation": "[체험·설명 포인트] 정차한 노란 통학차량 비상등과 바닥의 공이 바로 사고를 미리 읽는 전조 단서입니다. 어린이가 차체 앞 사각에서 뛰어나오기 시작할 때 아래 빨간 [즉시 브레이크] 버튼(또는 화면)을 누르면 반응속도와 제동 성공 여부가 측정됩니다."
      },
      {
        "id": "taxi_ex2",
        "no": "예시 2",
        "isExample": true,
        "type": "hotspot",
        "title": "[예시 2 · 위치탐색] 교차로 우회전 진입 시 전방·우측보도·사이드미러 3중 위험 찾기",
        "situation": "교차로 25km/h 우회전 진입 중 (우측 깜빡이 작동)",
        "precursor": "① 전방 정지선 앞 선행 차량의 빨간 브레이크등 점등 → ② 우측 횡단보도 연석에서 고개 숙인 스마트폰 보행자 이동 → ③ 우측 사이드미러(대형차는 언더미러 포함) 속 틈새로 빠르게 파고드는 오토바이",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 25
        },
        "timeLimitSec": 28,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.5,
            "r": 0.11,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "전방 횡단보도 정지선 앞 급정지 차량 (브레이크등·비상등 점등)"
          },
          {
            "id": "h2",
            "x": 0.75,
            "y": 0.59,
            "r": 0.11,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_phone",
            "label": "스마트폰만 보며 우측 횡단보도로 발을 내딛는 보행자"
          },
          {
            "id": "h3",
            "x": 0.935,
            "y": 0.44,
            "r": 0.11,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러 속 내 차와 연석 틈새로 파고드는 배달 오토바이"
          }
        ],
        "explanation": "[체험·설명 포인트] 6~10번 문항은 단순 전방 주시만으로는 풀 수 없도록 설계되었습니다. 전방 브레이크등(위험 A)뿐 아니라 우측 연석 보행자(위험 B), 그리고 사이드미러/언더미러 속 사각지대 위험(위험 C)까지 화면 위에 직접 손가락(마우스)으로 터치한 뒤 [위험 찾기 완료]를 누르시면 됩니다."
      }
    ],
    "general": [
      {
        "id": "general_ex1",
        "no": "예시 1",
        "isExample": true,
        "type": "reaction",
        "title": "[예시 1 · 인지반응] 스쿨존 정차 통학차량 앞 축구공 & 어린이 돌발 출현",
        "situation": "스쿨존 30km/h 서행 중 · 우측 통학차량 비상등 정차",
        "precursor": "① 암적색 어린이보호구역 노면과 우측 노란 통학차량의 비상등 점멸 확인 → ② 차체 앞쪽 바닥으로 축구공이 먼저 굴러나오며 노란 가방을 멘 어린이가 몸을 숙인 채 튀어나올 준비를 함",
        "env": {
          "weather": "day",
          "road": "school",
          "turnSignal": "none",
          "speedKmh": 30
        },
        "durationSec": 5.8,
        "onsetSec": 1.85,
        "hazardZone": "right_blind",
        "riskType": "latent",
        "cueActor": {
          "kind": "child_from_van",
          "preX": 0.75,
          "preY": 0.54,
          "postX": 0.55,
          "postY": 0.64,
          "label": "정차 통학차량 앞 사각에서 공을 쫓아 차도로 전력질주하는 어린이",
          "burstSec": 0.52
        },
        "ambient": [
          {
            "kind": "yellow_van",
            "x": 0.76,
            "y": 0.55
          },
          {
            "kind": "rolling_ball",
            "x": 0.63,
            "y": 0.61
          }
        ],
        "explanation": "[체험·설명 포인트] 정차한 노란 통학차량 비상등과 바닥의 공이 바로 사고를 미리 읽는 전조 단서입니다. 어린이가 차체 앞 사각에서 뛰어나오기 시작할 때 아래 빨간 [즉시 브레이크] 버튼(또는 화면)을 누르면 반응속도와 제동 성공 여부가 측정됩니다."
      },
      {
        "id": "general_ex2",
        "no": "예시 2",
        "isExample": true,
        "type": "hotspot",
        "title": "[예시 2 · 위치탐색] 교차로 우회전 진입 시 전방·우측보도·사이드미러 3중 위험 찾기",
        "situation": "교차로 25km/h 우회전 진입 중 (우측 깜빡이 작동)",
        "precursor": "① 전방 정지선 앞 선행 차량의 빨간 브레이크등 점등 → ② 우측 횡단보도 연석에서 고개 숙인 스마트폰 보행자 이동 → ③ 우측 사이드미러(대형차는 언더미러 포함) 속 틈새로 빠르게 파고드는 오토바이",
        "env": {
          "weather": "day",
          "road": "intersection",
          "turnSignal": "right",
          "speedKmh": 25
        },
        "timeLimitSec": 28,
        "hazards": [
          {
            "id": "h1",
            "x": 0.55,
            "y": 0.5,
            "r": 0.11,
            "zone": "front",
            "riskType": "visible",
            "actor": "stopped_brake_car",
            "label": "전방 횡단보도 정지선 앞 급정지 차량 (브레이크등·비상등 점등)"
          },
          {
            "id": "h2",
            "x": 0.75,
            "y": 0.59,
            "r": 0.11,
            "zone": "right_blind",
            "riskType": "latent",
            "actor": "ped_phone",
            "label": "스마트폰만 보며 우측 횡단보도로 발을 내딛는 보행자"
          },
          {
            "id": "h3",
            "x": 0.935,
            "y": 0.44,
            "r": 0.11,
            "zone": "mirror",
            "riskType": "latent",
            "actor": "mirror_moto_right",
            "label": "우측 사이드미러 속 내 차와 연석 틈새로 파고드는 배달 오토바이"
          }
        ],
        "explanation": "[체험·설명 포인트] 6~10번 문항은 단순 전방 주시만으로는 풀 수 없도록 설계되었습니다. 전방 브레이크등(위험 A)뿐 아니라 우측 연석 보행자(위험 B), 그리고 사이드미러/언더미러 속 사각지대 위험(위험 C)까지 화면 위에 직접 손가락(마우스)으로 터치한 뒤 [위험 찾기 완료]를 누르시면 됩니다."
      }
    ]
  }
};
