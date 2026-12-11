import { useEffect, useState } from 'react'
import { heroSlides } from '../data'
import './Hero.css'

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length)
    }, 5600)
    return () => clearInterval(timer)
  }, [])

  const slide = heroSlides[index]

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="주요 배너">
      <div className={`hero-stage tone-${slide.tone}`} key={slide.id}>
        <div className="hero-visual" aria-hidden="true">
          <div className="orb orb-a" />
          <div className="orb orb-b" />
          <div className="device-silhouette" />
          <div className="grid-lines" />
        </div>
        <div className="hero-copy container">
          <p className="hero-eyebrow">{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <p className="hero-sub">{slide.subtitle}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#products">
              {slide.cta}
            </a>
            <a className="btn btn-ghost" href="#categories">
              카테고리 보기
            </a>
          </div>
        </div>
      </div>

      <div className="hero-dots container" role="tablist" aria-label="배너 선택">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`${s.title} 배너`}
            className={i === index ? 'is-active' : ''}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  )
}
