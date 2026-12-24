import { useContent } from '../ContentContext'
import './Products.css'

function ProductArt({ hue }) {
  return (
    <div
      className="product-art"
      style={{
        background: `
          radial-gradient(circle at 28% 24%, hsla(${hue}, 55%, 68%, 0.4), transparent 42%),
          linear-gradient(155deg, hsl(${hue} 22% 22%), hsl(${hue + 12} 28% 34%))
        `,
      }}
      aria-hidden="true"
    >
      <div className="product-shape" />
    </div>
  )
}

export default function Products() {
  const { products } = useContent()

  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-head">
          <h2>{products.heading}</h2>
          <p>{products.intro}</p>
        </div>
        <ul className="product-grid">
          {products.items.map((product) => (
            <li key={product.id}>
              <article className="product-card">
                <div className="product-media">
                  <span className="product-badge">{product.badge}</span>
                  <ProductArt hue={product.hue} />
                </div>
                <div className="product-body">
                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <div className="product-meta">
                    <span>{product.meta}</span>
                    <a href="#quote">견적 요청</a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
