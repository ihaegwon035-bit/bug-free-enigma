import { company } from '../data'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-label="메인 배너">
      <div className="hero-stage">
        <div className="hero-visual" aria-hidden="true">
          <div className="kraft-plane" />
          <div className="box-stack">
            <span className="box box-a" />
            <span className="box box-b" />
            <span className="box box-c" />
          </div>
          <div className="grain" />
        </div>
        <div className="hero-copy container">
          <p className="hero-eyebrow">성수동 스마트 박스공장</p>
          <h1>
            {company.brand}
            <span>싸바리박스 제조전문</span>
          </h1>
          <p className="hero-sub">
            독일 자동화 설비와 장인정신으로, 브랜드에 맞는 프리미엄 패키지를
            제작합니다.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#quote">
              견적문의
            </a>
            <a className="btn btn-ghost" href="#products">
              제품 보기
            </a>
          </div>
        </div>
      </div>
      <div className="hero-cards container" aria-label="주요 메뉴">
        {[
          { href: '#company', label: '회사소개', desc: '공장·철학·오시는 길' },
          { href: '#products', label: '제품', desc: '싸바리·쇼바리·선물상자' },
          { href: '#equipment', label: '가동설비', desc: '생산 설비와 스펙' },
          { href: '#quote', label: '견적문의', desc: '빠른 제작 상담' },
        ].map((card) => (
          <a key={card.href} className="hero-card" href={card.href}>
            <strong>{card.label}</strong>
            <span>{card.desc}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
