import { promos } from '../data'
import './PromoBanners.css'

export default function PromoBanners() {
  return (
    <section className="promos section" aria-label="프로모션">
      <div className="container promo-grid">
        {promos.map((promo) => (
          <article key={promo.id} className={`promo-banner tone-${promo.tone}`}>
            <div className="promo-copy">
              <h2>{promo.title}</h2>
              <p>{promo.text}</p>
              <a className="btn btn-light" href="#benefits">
                {promo.cta}
              </a>
            </div>
            <div className="promo-art" aria-hidden="true">
              <span className="ring ring-1" />
              <span className="ring ring-2" />
              <span className="block" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
