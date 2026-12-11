import { equipment } from '../data'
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
  return (
    <section id="equipment" className="equipment section">
      <div className="container">
        <div className="section-head">
          <h2>가동설비</h2>
          <p>
            독일 Kolbus 자동화 라인을 비롯해 금박·톰슨·실사출력까지, 프리미엄 패키지 생산에
            필요한 설비를 운영합니다.
          </p>
        </div>
        <ul className="equip-grid">
          {equipment.map((item) => (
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
