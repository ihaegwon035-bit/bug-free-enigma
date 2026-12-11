import { categories } from '../data'
import './CategoryQuickLinks.css'

function CategoryGlyph({ hue }) {
  return (
    <span
      className="cat-glyph"
      style={{
        background: `linear-gradient(145deg, hsl(${hue} 55% 42%), hsl(${hue + 20} 40% 22%))`,
      }}
      aria-hidden="true"
    >
      <span className="cat-glyph-inner" />
    </span>
  )
}

export default function CategoryQuickLinks() {
  return (
    <section id="categories" className="categories section">
      <div className="container">
        <div className="section-head">
          <h2>카테고리 바로가기</h2>
          <p>관심 있는 제품을 빠르게 찾아보세요.</p>
        </div>
        <ul className="category-row">
          {categories.map((cat) => (
            <li key={cat.id}>
              <a className="category-link" href={`#${cat.id}`}>
                <CategoryGlyph hue={cat.hue} />
                <span>{cat.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
