import { products } from '../data'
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
  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-head">
          <h2>제품</h2>
          <p>싸바리·쇼바리·선물상자부터 맞춤 제작까지, 브랜드에 맞는 패키지를 제안합니다.</p>
        </div>
        <ul className="product-grid">
          {products.map((product) => (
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
