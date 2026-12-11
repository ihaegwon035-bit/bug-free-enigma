export const navItems = [
  {
    id: 'mobile',
    label: '모바일',
    columns: [
      {
        title: '스마트폰',
        links: ['박스폰 X7', '박스폰 S5', '박스폰 A3', '중고폰 보상'],
      },
      {
        title: '웨어러블',
        links: ['박스워치 Pro', '박스밴드 Fit', '액세서리'],
      },
      {
        title: '태블릿',
        links: ['박스탭 Ultra', '박스탭 Lite', '키보드 커버'],
      },
    ],
  },
  {
    id: 'av',
    label: 'TV/영상·음향',
    columns: [
      {
        title: 'TV',
        links: ['QLED 75형', 'OLED 65형', '스마트 모니터', '사운드바'],
      },
      {
        title: '오디오',
        links: ['무선 이어폰', '블루투스 스피커', '홈시어터'],
      },
    ],
  },
  {
    id: 'appliance',
    label: '가전',
    columns: [
      {
        title: '주방가전',
        links: ['냉장고', '식기세척기', '전자레인지', '인덕션'],
      },
      {
        title: '생활가전',
        links: ['세탁기', '건조기', '청소기', '공기청정기'],
      },
      {
        title: '계절가전',
        links: ['에어컨', '제습기', '선풍기'],
      },
    ],
  },
  {
    id: 'pc',
    label: 'PC/주변기기',
    columns: [
      {
        title: '노트북',
        links: ['박스북 Pro 16', '박스북 Air 14', '게이밍 노트북'],
      },
      {
        title: '데스크톱',
        links: ['올인원 PC', '미니 PC', '모니터'],
      },
      {
        title: '주변기기',
        links: ['키보드', '마우스', '웹캠', '도킹스테이션'],
      },
    ],
  },
  {
    id: 'support',
    label: '지원',
    columns: [
      {
        title: '고객지원',
        links: ['제품 등록', 'A/S 예약', '매뉴얼 다운로드', 'FAQ'],
      },
      {
        title: '매장/서비스',
        links: ['가까운 매장 찾기', '출장 서비스', '원격 지원'],
      },
    ],
  },
  {
    id: 'benefits',
    label: '구매혜택',
    columns: [
      {
        title: '프로모션',
        links: ['이달의 혜택', '멤버십 포인트', '무이자 할부', '사은품'],
      },
      {
        title: '비즈니스',
        links: ['기업 구매', '교육 할인', '대량 견적'],
      },
    ],
  },
]

export const heroSlides = [
  {
    id: 1,
    eyebrow: '신제품 공개',
    title: '박스폰 X7',
    subtitle: '더 밝게, 더 오래. 하루를 여는 디스플레이와 올데이 배터리.',
    cta: '자세히 보기',
    tone: 'midnight',
  },
  {
    id: 2,
    eyebrow: '홈 엔터테인먼트',
    title: '시네마 QLED 75',
    subtitle: '거실을 극장으로. 선명한 컬러와 공간에 맞춘 사운드.',
    cta: '구매하기',
    tone: 'ocean',
  },
  {
    id: 3,
    eyebrow: '스마트 홈',
    title: '에어케어 패키지',
    subtitle: '공기청정·제습·냉방을 하나로. 앱으로 간편하게 관리하세요.',
    cta: '혜택 확인',
    tone: 'forest',
  },
]

export const categories = [
  { id: 'phone', label: '스마트폰', hue: 195 },
  { id: 'tv', label: 'TV', hue: 220 },
  { id: 'wash', label: '세탁기', hue: 175 },
  { id: 'fridge', label: '냉장고', hue: 200 },
  { id: 'air', label: '에어컨', hue: 185 },
  { id: 'laptop', label: '노트북', hue: 210 },
  { id: 'watch', label: '웨어러블', hue: 160 },
  { id: 'audio', label: '오디오', hue: 230 },
]

export const products = [
  {
    id: 'p1',
    badge: '베스트',
    name: '박스폰 X7 256GB',
    desc: '6.7형 AMOLED · 5000mAh',
    price: '1,199,000',
    hue: 205,
  },
  {
    id: 'p2',
    badge: '신제품',
    name: '시네마 QLED 75형',
    desc: '4K · 120Hz · 사운드바 번들',
    price: '2,490,000',
    hue: 225,
  },
  {
    id: 'p3',
    badge: '인기',
    name: '박스북 Air 14',
    desc: '초경량 1.2kg · 18시간 배터리',
    price: '1,590,000',
    hue: 190,
  },
  {
    id: 'p4',
    badge: '혜택',
    name: '스팀워시 세탁기 12kg',
    desc: 'AI 코스 · 에너지 1등급',
    price: '989,000',
    hue: 170,
  },
  {
    id: 'p5',
    badge: '추천',
    name: '박스워치 Pro',
    desc: '헬스 트래킹 · LTE 옵션',
    price: '449,000',
    hue: 155,
  },
  {
    id: 'p6',
    badge: '한정',
    name: '듀얼 이어버즈 Neo',
    desc: '노이즈캔슬 · 32시간 재생',
    price: '219,000',
    hue: 240,
  },
]

export const promos = [
  {
    id: 'pr1',
    title: '멤버십 더블 포인트',
    text: '이달 구매 시 적립 포인트 2배. 앱 가입 즉시 적용.',
    cta: '멤버십 가입',
    tone: 'teal',
  },
  {
    id: 'pr2',
    title: '가전 패키지 특가',
    text: '세탁기+건조기 세트 구매 시 최대 20만원 할인.',
    cta: '패키지 보기',
    tone: 'navy',
  },
]

export const footerColumns = [
  {
    title: '제품',
    links: ['모바일', 'TV/AV', '가전', 'PC', '액세서리'],
  },
  {
    title: '구매',
    links: ['온라인 스토어', '매장 찾기', '기업 구매', '이벤트'],
  },
  {
    title: '지원',
    links: ['고객센터', 'A/S 안내', '다운로드', '보증'],
  },
  {
    title: '회사',
    links: ['회사 소개', '채용', '보도자료', '윤리경영'],
  },
]
