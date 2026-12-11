export const navItems = [
  { id: 'company', label: '회사소개' },
  { id: 'products', label: '제품' },
  { id: 'equipment', label: '가동설비' },
  { id: 'quote', label: '견적문의' },
]

export const company = {
  name: '(주)박스카카오',
  brand: '박스카카오',
  tagline: '싸바리박스 제조전문 · 성수동 스마트 박스공장',
  summary:
    '성수동에서 프리미엄 싸바리·쇼바리 박스를 제조합니다. 독일 Kolbus 자동화 설비를 바탕으로 다품종 소량부터 대량 생산까지 대응하며, 코스메틱·쥬얼리·명절 선물·전자·의료용 패키지를 맞춤 제작합니다.',
  highlights: [
    {
      title: '정밀 생산',
      text: '최신 자동화 시스템으로 완성도 높은 박스를 만듭니다.',
    },
    {
      title: '다품종 소량',
      text: '소량 맞춤부터 시즌 대량 발주까지 유연하게 대응합니다.',
    },
    {
      title: '친환경 권장',
      text: '재활용·자연친화 소재 옵션을 확대해 나가고 있습니다.',
    },
  ],
  values: [
    { title: '장인정신', en: 'Craftsmanship', text: '잘 만들어진 하나의 가치를 믿습니다.' },
    { title: '합당한 가격', en: 'Fair Pricing', text: '품질은 높이고 단가는 합리적으로.' },
    { title: '지속가능', en: 'Sustainability', text: '친환경 제작을 권장하고 실천합니다.' },
  ],
  address: '서울시 성동구 성수이로 94, 세림빌딩',
  addressDetail: '2호선 성수역 3번 출구 한강 방향 1분 (고객 주차장 준비)',
  tel: '02-462-4688',
  fax: '02-462-4689',
  email: 'boxkakao1@gmail.com',
  hours: '월~금 09:00–19:00 (점심 12:00–13:00)',
  ceo: '이해권',
  bizNo: '807-88-02391',
  privacyOfficer: '이해권',
}

export const products = [
  {
    id: 'p1',
    badge: '인기',
    name: '하드보드 2단 싸바리',
    desc: '고급 기프트·코스메틱용 기본형 박스',
    meta: '소량·대량 제작',
    hue: 30,
  },
  {
    id: 'p2',
    badge: '특허',
    name: '쇼바리박스',
    desc: '쇼핑백과 싸바리가 하나로 결합된 구조',
    meta: '하청 제작 가능',
    hue: 20,
  },
  {
    id: 'p3',
    badge: '추천',
    name: '자석형 표지 박스',
    desc: '프리미엄 개봉감을 주는 자석 클로저',
    meta: '맞춤 디자인',
    hue: 38,
  },
  {
    id: 'p4',
    badge: '명절',
    name: '명절 선물 패키지',
    desc: '인삼·건강식품·주류 포장에 적합',
    meta: '시즌 대량 대응',
    hue: 15,
  },
  {
    id: 'p5',
    badge: '친환경',
    name: '에코 소재 박스',
    desc: '재활용·자연친화 소재 옵션 제공',
    meta: '친환경 권장',
    hue: 140,
  },
  {
    id: 'p6',
    badge: '맞춤',
    name: '책표지형 양장본 박스',
    desc: '리본·표지 변형이 자유로운 양장 구조',
    meta: '디자인 협의',
    hue: 210,
  },
]

export const equipment = [
  {
    id: 'e1',
    name: 'Kolbus 전자동 싸바리',
    spec: '독일 Kolbus 고급 박스 제조설비',
    capacity: '프리미엄 싸바리 연속 생산',
    note: '아시아 초기 도입급 자동화 라인',
    hue: 28,
  },
  {
    id: 'e2',
    name: '반자동·수동 싸바리',
    spec: '반자동 1대 + 수작업 라인 1식',
    capacity: '소량·특수 스펙 대응',
    note: '까다로운 맞춤 주문 처리',
    hue: 18,
  },
  {
    id: 'e3',
    name: '하이델 금박기',
    spec: '하이델베르크 금박 가공',
    capacity: '박·홀로그램 등 고급 후가공',
    note: '브랜드 패키지 디테일 강화',
    hue: 40,
  },
  {
    id: 'e4',
    name: '하이델·하드롱 톰슨기',
    spec: '톰슨 재단 / 특전지 대응',
    capacity: '정밀 칼선·형압 가공',
    note: '다양한 소재·규격 지원',
    hue: 200,
  },
  {
    id: 'e5',
    name: '표지발이 접착기',
    spec: '표지·케이스 접착 자동화',
    capacity: '표지형·양장형 박스 생산',
    note: '안정적인 마감 품질',
    hue: 160,
  },
  {
    id: 'e6',
    name: 'CANON 실사출력기',
    spec: '최신 실사 출력 2대',
    capacity: '샘플·소량 그래픽 출력',
    note: '제품 촬영 스튜디오 병행',
    hue: 210,
  },
]

export const productTypes = [
  '싸바리박스',
  '쇼바리박스',
  '선물상자',
  '택배박스',
  '맞춤제작',
  '기타',
]

export const footerColumns = [
  {
    title: '바로가기',
    links: [
      { label: '회사소개', href: '#company' },
      { label: '제품', href: '#products' },
      { label: '가동설비', href: '#equipment' },
      { label: '견적문의', href: '#quote' },
    ],
  },
  {
    title: '제품',
    links: [
      { label: '싸바리박스', href: '#products' },
      { label: '쇼바리박스', href: '#products' },
      { label: '선물상자', href: '#products' },
      { label: '맞춤제작', href: '#products' },
    ],
  },
  {
    title: '연락',
    links: [
      { label: '전화 문의', href: 'tel:024624688' },
      { label: '이메일', href: 'mailto:boxkakao1@gmail.com' },
      { label: '오시는 길', href: '#company' },
    ],
  },
]
