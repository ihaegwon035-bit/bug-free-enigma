import { useContent } from '../ContentContext'
import './Equipment.css'

function EquipmentArt({ hue }) {
  return (
    <div
      className="equip-art"
      style={{
        background: `
          linear-gradient(135deg, hsl(${hue} 18% 18%), hsl(${hue + 20} 22% 30%)),
          repeating-linear-gradient(
            90deg,
            transparent 0 10px,
            rgba(255, 255, 255, 0.03) 10px 12px
          )
        `,
      }}
      aria-hidden="true"
    >
      <div className="equip-machine">
        <span className="equip-body" />
        <span className="equip-roller" />
        <span className="equip-panel" />
      </div>
      <p className="equip-placeholder">설비 이미지</p>
    </div>
  )
}

export default function Equipment() {
  const { equipment } = useContent()

  return (
    <section id="equipment" className="equipment section">
      <div className="container">
        <div className="section-head">
          <h2>{equipment.heading}</h2>
          <p>{equipment.intro}</p>
        </div>
        <ul className="equip-grid">
          {equipment.items.map((item) => (
            <li key={item.id}>
              <article className="equip-card">
                <EquipmentArt hue={item.hue} />
                <div className="equip-body-copy">
                  <h3>{item.name}</h3>
                  <dl>
                    <div>
                      <dt>스펙</dt>
                      <dd>{item.spec}</dd>
                    </div>
                    <div>
                      <dt>생산 능력</dt>
                      <dd>{item.capacity}</dd>
                    </div>
                    <div>
                      <dt>비고</dt>
                      <dd>{item.note}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
