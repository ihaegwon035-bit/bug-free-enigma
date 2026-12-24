import { company } from '../data'
import { useContent } from '../ContentContext'
import './Company.css'

export default function Company() {
  const { company: copy } = useContent()

  return (
    <section id="company" className="company section">
      <div className="container">
        <div className="section-head">
          <h2>{copy.heading}</h2>
          <p>{copy.tagline}</p>
        </div>

        <div className="company-grid">
          <article className="company-intro">
            <h3>{copy.name}</h3>
            <p>{copy.summary}</p>
            <ul className="highlight-list">
              {copy.highlights.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </article>

          <aside className="company-panel">
            <h3>오시는 길 · 연락처</h3>
            <dl>
              <div>
                <dt>주소</dt>
                <dd>
                  {company.address}
                  <small>{company.addressDetail}</small>
                </dd>
              </div>
              <div>
                <dt>전화</dt>
                <dd>
                  <a href={`tel:${company.tel.replaceAll('-', '')}`}>{company.tel}</a>
                </dd>
              </div>
              <div>
                <dt>팩스</dt>
                <dd>{company.fax}</dd>
              </div>
              <div>
                <dt>이메일</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
              <div>
                <dt>운영</dt>
                <dd>{company.hours}</dd>
              </div>
              <div>
                <dt>대표</dt>
                <dd>{company.ceo}</dd>
              </div>
            </dl>
          </aside>
        </div>

        <ul className="value-row">
          {company.values.map((value) => (
            <li key={value.title}>
              <p className="value-en">{value.en}</p>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
