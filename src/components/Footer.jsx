import { footerColumns } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-mark" aria-hidden="true" />
            <span>박스제작</span>
          </div>
          <p>
            일상 속 기술을 더 가깝게. 모바일부터 가전까지, 박스제작 공식 온라인
            스토어 데모 사이트입니다.
          </p>
        </div>
        <div className="footer-cols">
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-col">
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href={`#${link}`}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="company-info">
            <p>
              <strong>박스제작 주식회사</strong> · 대표 김박스 · 사업자등록번호
              000-00-00000
            </p>
            <p>서울특별시 강남구 테헤란로 000 · 고객센터 1588-0000 (평일 09:00–18:00)</p>
            <p className="legal-links">
              <a href="#privacy">개인정보처리방침</a>
              <a href="#terms">이용약관</a>
              <a href="#cookie">쿠키 설정</a>
            </p>
          </div>
          <p className="copyright">© {new Date().getFullYear()} BoxJejak. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
