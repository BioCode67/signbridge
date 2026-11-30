// 재난별 행동요령 — 행정안전부 국민행동요령을 짧은 문장으로 간추린 것.
// (출처: 행정안전부 국민재난안전포털 국민행동요령. 문장은 수어 번역이 잘 되도록
//  간결한 명령형으로 다듬었다.)
//
// 받기 화면에서 재난문자를 보다가 "행동요령"을 누르면 이 문장들을 수어로 이어 본다.
// 문장 단위로 재생하는 이유: 한 문장씩 확인하고 넘어가는 쪽이 급박한 상황에서
// 기억에 남는다 — 긴 문단 통재생은 흘러가 버린다.

export interface SafetyGuide {
  /** 재난문자 분류 코드(feed category) 목록 — 여러 코드가 한 요령을 공유한다. */
  codes: string[]
  name: string
  icon: string
  steps: string[]
}

export const SAFETY_GUIDES: SafetyGuide[] = [
  {
    codes: ['EARTHQUAKE'], name: '지진', icon: '🌏',
    steps: [
      '가구 아래로 들어가 몸을 보호하세요.',
      '흔들리는 것이 멈추면 전기와 가스를 잠그세요.',
      '엘리베이터를 타지 말고 계단으로 대피하세요.',
      '운동장이나 공원 등 넓은 곳으로 가세요.',
    ],
  },
  {
    codes: ['HEAVYRAIN', 'DELUGEFLOOD', 'FLOODING', 'DAMBREAK'], name: '호우·침수', icon: '🌊',
    steps: [
      '지하 공간과 하천 근처를 피하세요.',
      '높은 곳으로 대피하세요.',
      '물이 올라오면 바로 건물 밖으로 나오세요.',
      '침수된 도로는 걷지 마세요.',
    ],
  },
  {
    codes: ['TYPHOON', 'STRONGWIND', 'WINDWAVES'], name: '태풍·강풍', icon: '🌀',
    steps: [
      '밖에 나가지 말고 안에 있으세요.',
      '창문을 닫고 창문에서 떨어져 있으세요.',
      '간판과 나무 아래를 피하세요.',
      '해안가에 가지 마세요.',
    ],
  },
  {
    codes: ['FIRE', 'FORESTFIRE', 'EXPLOSION'], name: '화재', icon: '🔥',
    steps: [
      '젖은 수건으로 코와 입을 막으세요.',
      '몸을 숙이고 벽을 따라 대피하세요.',
      '엘리베이터를 타지 말고 계단으로 가세요.',
      '밖으로 나온 뒤에 다시 들어가면 안 됩니다.',
    ],
  },
  {
    codes: ['COLDWAVE', 'HEAVYSNOW'], name: '한파·대설', icon: '❄️',
    steps: [
      '밖에 적게 나가고 따뜻하게 입으세요.',
      '수도꼭지를 조금 열어 동파를 막으세요.',
      '얼음길을 조심하세요.',
      '노인과 아이는 집 안에 있으세요.',
    ],
  },
  {
    codes: ['LANDSLIDE'], name: '산사태', icon: '⛰️',
    steps: [
      '산 근처를 피해 안전한 곳으로 대피하세요.',
      '집 근처 배수로를 미리 점검하세요.',
      '이상한 소리가 있으면 바로 대피하세요.',
    ],
  },
  {
    codes: ['FINEDUST', 'YELLOWDUST'], name: '미세먼지·황사', icon: '😷',
    steps: [
      '밖에 나갈 때 마스크를 쓰세요.',
      '외출 후 손과 얼굴을 씻으세요.',
      '창문을 닫으세요.',
    ],
  },
  {
    codes: ['PREVENTIONOFINFECTIOUSDISEASES', 'ANIMALDISEASE'], name: '감염병', icon: '🧼',
    steps: [
      '손을 자주 씻으세요.',
      '사람이 많은 곳에서는 마스크를 쓰세요.',
      '열이 있으면 병원에 가세요.',
    ],
  },
  {
    codes: ['POWEROUTAGESANDPOWERSHORTAGES', 'ELECTRICGASACCIDENT'], name: '정전·전기', icon: '🔌',
    steps: [
      '난방 기계 전기를 뽑으세요.',
      '냉장고 문을 자주 열지 마세요.',
      '전선이 떨어져 있으면 만지면 안 됩니다.',
    ],
  },
  {
    codes: ['CHEMICALACCIDENT'], name: '화학사고', icon: '☣️',
    steps: [
      '사고 장소에서 바람 반대 방향으로 대피하세요.',
      '창문을 닫고 외부 공기를 막으세요.',
      '젖은 수건으로 코와 입을 가리세요.',
    ],
  },
  {
    codes: ['CIVILAIRDEFENSEALERT'], name: '민방위', icon: '🚨',
    steps: [
      '가까운 지하 대피소로 이동하세요.',
      '안내 방송과 문자를 계속 확인하세요.',
      '차량은 도로 오른쪽에 세우세요.',
    ],
  },
  // ── 2026-11-30 추가: 피드 갈래 41종 중 행동요령이 비어 있던 자리.
  // 문장마다 번역 결과를 글로스로 직접 확인하고 넣었다(부정·장소·숫자가 뒤집히지 않는지).
  // 버린 표현과 이유: "바로"(→'바', 지금은 시드로 고침), "119에"(→'백 십 구', 지금은 긴급번호 규칙으로 고침),
  // "구명조끼·갇히면·정해진 길·해가 지기"(사전에 없어 통째로 빠짐), "엘리베이터 안에서"(→아니다).
  {
    codes: ['HEATWAVE'], name: '폭염', icon: '☀️',
    steps: [
      '물을 자주 마시세요.',
      '낮에는 밖에 나가지 마세요.',
      '시원한 곳에서 쉬세요.',
      '어지러우면 즉시 도움을 요청하세요.',
    ],
  },
  {
    codes: ['TSUNAMI', 'TSUNAMIEARTHQUAKE'], name: '지진해일', icon: '🌊',
    steps: [
      '해안가에서 즉시 멀리 떨어지세요.',
      '높은 곳으로 대피하세요.',
      '물이 빠져도 바다에 가지 마세요.',
    ],
  },
  {
    codes: ['THUNDERBOLT'], name: '낙뢰', icon: '⚡',
    steps: [
      '건물 안으로 대피하세요.',
      '나무와 전봇대에서 떨어지세요.',
      '산 위에 있으면 아래로 내려가세요.',
    ],
  },
  {
    codes: ['SUMMERTIMEWATERGAME'], name: '물놀이', icon: '🏊',
    steps: [
      '준비운동을 하고 물에 들어가세요.',
      '깊은 곳에 들어가지 마세요.',
      '혼자 물에 들어가지 마세요.',
    ],
  },
  {
    codes: ['MOUNTAINSAFETYACCIDENT'], name: '산행', icon: '🥾',
    steps: [
      '저녁이 되기 전에 산에서 내려오세요.',
      '등산로로만 다니세요.',
      '혼자 산에 가지 마세요.',
    ],
  },
  {
    codes: ['TRAFFICACCIDENT'], name: '교통사고', icon: '🚗',
    steps: [
      '비상등을 켜세요.',
      '차 밖 안전한 곳에서 기다리세요.',
      '차가 다니는 길에 서 있지 마세요.',
    ],
  },
  {
    codes: ['FIRSTAID'], name: '응급처치', icon: '🩹',
    steps: [
      '먼저 119에 신고하세요.',
      '쓰러진 사람의 숨을 확인하세요.',
      '피가 많이 흐르면 깨끗한 천으로 누르세요.',
    ],
  },
  {
    codes: ['DROUGHT'], name: '가뭄', icon: '🏜️',
    steps: ['물을 아껴 쓰세요.'],
  },
  {
    codes: ['VOLCANICERUPTION'], name: '화산', icon: '🌋',
    steps: [
      '마스크를 쓰고 집 안으로 대피하세요.',
      '창문과 문을 닫으세요.',
    ],
  },
  {
    codes: ['ELEVATORSAFETYACCIDENT'], name: '승강기', icon: '🛗',
    steps: [
      '엘리베이터가 멈추면 비상 전화로 연락하세요.',
      '문을 강제로 열지 마세요.',
    ],
  },
  {
    // 출처: 국민재난안전포털 단수 대비 행동요령(미리 물 받아 두기, 재공급 직후·이상한 수돗물은 마시지 않기).
    codes: ['DRINGKINGWATER'], name: '단수·수돗물', icon: '🚰',
    steps: [
      '단수에 대비해 물을 미리 받아 두세요.',
      '수돗물 색이 이상하면 마시지 마세요.',
      '수돗물은 끓여서 드세요.',
    ],
  },
  {
    // 출처: 해양경찰청 해양오염(유류 유출) 주민 행동요령(맨손 접촉 금지, 오염 해안 출입 자제).
    codes: ['OILACCIDENT'], name: '기름 유출', icon: '🛢️',
    steps: [
      '흘러나온 기름을 만지지 마세요.',
      '기름이 퍼진 해안에 가지 마세요.',
    ],
  },
  {
    // 출처: 경찰청 실종아동 예방 수칙(평소 사진·옷차림 기록, 실종 즉시 112 신고).
    codes: ['PREVENTIONOFMISSINGPERSONSKIDNAPPING'], name: '실종', icon: '🔎',
    steps: [
      '아이를 잃어버리면 바로 112에 신고하세요.',
      '실종자를 보면 112에 신고하세요.',
      '아이 사진과 옷차림을 미리 기록해 두세요.',
    ],
  },
  {
    // 출처: 행정안전부 어린이놀이시설 안전수칙(안전띠 착용, 멈추면 자리에서 기다리기).
    codes: ['SAFETYACCIDENTATCHILDRENSAMUSEMENTFACILITIES'], name: '어린이 놀이시설', icon: '🎠',
    steps: [
      '놀이기구는 안전띠를 매고 타세요.',
      '놀이기구가 멈추면 자리에 앉아 기다리세요.',
    ],
  },
  {
    // 출처: 서울시 지하철 화재 안전가이드·자치구 국민행동요령(비상통화장치로 알리기,
    // 코와 입을 막고 낮은 자세로 유도에 따라 대피, 승강장에서 선로로 뛰어내리지 않기).
    // '승무원'은 사전에서 `묻다1`로 나가 `직원`으로 바꿨다.
    codes: ['RAILWAYSUBWAYTAXIACCIDENT'], name: '철도·지하철', icon: '🚇',
    steps: [
      '비상 전화로 직원에게 알리세요.',
      '젖은 수건으로 코와 입을 막으세요.',
      '몸을 숙이고 직원의 안내에 따라 대피하세요.',
      '선로로 뛰어내리지 마세요.',
    ],
  },
]

/** 분류 코드로 행동요령을 찾는다. 없으면 null — 억지로 엉뚱한 요령을 보여주지 않는다. */
export function guideFor(category?: string): SafetyGuide | null {
  if (!category) return null
  return SAFETY_GUIDES.find((g) => g.codes.includes(category)) ?? null
}
