import { useEffect, useState } from 'react'
import { company, navItems } from '../data'
import './Header.css'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-bar container">
        <button
          className="hamburger"
          type="button"
          aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <a href="/" className="logo" aria-label={`${company.brand} 홈`}>
          <span className="logo-mark" aria-hidden="true">
            <span />
          </span>
          <span className="logo-text">
            {company.brand}
            <small>BOXKAKAO</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="주요 메뉴">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a className="nav-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="quote-chip desktop-only" href="#quote">
          바로 견적
        </a>
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' is-open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-nav" aria-label="모바일 메뉴">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      {mobileOpen ? (
        <button
          type="button"
          className="mobile-backdrop"
          aria-label="메뉴 닫기"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}
    </header>
  )
}
