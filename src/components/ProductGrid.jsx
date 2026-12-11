import { products } from '../data'
import './ProductGrid.css'

function ProductArt({ hue }) {
  return (
    <div
      className="product-art"
      style={{
        background: `
          radial-gradient(circle at 30% 25%, hsla(${hue}, 70%, 70%, 0.45), transparent 45%),
          linear-gradient(160deg, hsl(${hue} 28% 18%), hsl(${hue + 18} 35% 28%))
        `,
      }}
      aria-hidden="true"
    >
      <div className="product-shape" />
      <div className="product-shine" />
    </div>
  )
}

export default function ProductGrid() {
  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-head section-head-row">
          <div>
            <h2>추천 제품</h2>
            <p>지금 가장 많이 찾는 박스제작 라인업입니다.</p>
          </div>
          <a className="text-link" href="#all">
            전체 보기
          </a>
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
                    <strong>{product.price}원</strong>
                    <button type="button" className="buy-btn">
                      구매하기
                    </button>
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
