import { company, equipment, products } from './data'

export const STORAGE_KEY = 'boxkakao-site-content'

export const defaultContent = {
  hero: {
    eyebrow: '성수동 스마트 박스공장',
    title: '박스카카오',
    subtitleLine: '싸바리박스 제조전문',
    subtitle:
      '독일 자동화 설비와 장인정신으로, 브랜드에 맞는 프리미엄 패키지를 제작합니다.',
  },
  company: {
    heading: '회사소개',
    tagline: company.tagline,
    name: company.name,
    summary: company.summary,
    highlights: company.highlights.map((item) => ({ ...item })),
  },
  products: {
    heading: '제품',
    intro:
      '싸바리·쇼바리·선물상자부터 맞춤 제작까지, 브랜드에 맞는 패키지를 제안합니다.',
    items: products.map((item) => ({ ...item })),
  },
  equipment: {
    heading: '가동설비',
    intro:
      '독일 Kolbus 자동화 라인을 비롯해 금박·톰슨·실사출력까지, 프리미엄 패키지 생산에 필요한 설비를 운영합니다.',
    items: equipment.map((item) => ({ ...item })),
  },
  quote: {
    heading: '견적문의',
    intro:
      '제작 수량, 규격, 재질을 알려주시면 담당자가 빠르게 검토 후 연락드립니다. 아래 항목을 빠짐없이 작성해 주세요.',
    successTitle: '문의가 접수되었습니다',
    successText: '견적 요청을 확인했습니다. 영업일 기준 빠르게 연락드리겠습니다.',
  },
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function mergeContent(saved) {
  const base = clone(defaultContent)
  if (!saved || typeof saved !== 'object') return base

  return {
    hero: { ...base.hero, ...(saved.hero || {}) },
    company: {
      ...base.company,
      ...(saved.company || {}),
      highlights: Array.isArray(saved.company?.highlights)
        ? saved.company.highlights
        : base.company.highlights,
    },
    products: {
      ...base.products,
      ...(saved.products || {}),
      items: Array.isArray(saved.products?.items)
        ? saved.products.items
        : base.products.items,
    },
    equipment: {
      ...base.equipment,
      ...(saved.equipment || {}),
      items: Array.isArray(saved.equipment?.items)
        ? saved.equipment.items
        : base.equipment.items,
    },
    quote: { ...base.quote, ...(saved.quote || {}) },
  }
}

export function loadContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return clone(defaultContent)
    return mergeContent(JSON.parse(raw))
  } catch {
    return clone(defaultContent)
  }
}

export function saveContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
  window.dispatchEvent(new Event('boxkakao-content-updated'))
}

export function resetContent() {
  localStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event('boxkakao-content-updated'))
}
