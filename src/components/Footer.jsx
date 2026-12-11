import { company, footerColumns } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-mark" aria-hidden="true">
              <span />
            </span>
            <span>{company.brand}</span>
          </div>
          <p>{company.tagline}</p>
        </div>
        <div className="footer-cols">
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-col">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container company-info">
          <p>
            <strong>{company.name}</strong> · 대표 {company.ceo} · 사업자등록번호 {company.bizNo}
          </p>
          <p>
            {company.address} · Tel. {company.tel} · Fax. {company.fax} · E-mail. {company.email}
          </p>
          <p>개인정보 보호책임자: {company.privacyOfficer}</p>
          <p className="copyright">
            © {new Date().getFullYear()} {company.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
