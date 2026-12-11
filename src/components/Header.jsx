import { useEffect, useState } from 'react'
import { navItems } from '../data'
import './Header.css'

function IconSearch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function IconCart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h2l1.5 11h11L21 8H7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.4" fill="currentColor" />
      <circle cx="17" cy="20" r="1.4" fill="currentColor" />
    </svg>
  )
}

function IconUser() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M5 19c1.6-3.2 4-4.8 7-4.8s5.4 1.6 7 4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null)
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

        <a href="/" className="logo" aria-label="박스제작 홈">
          <span className="logo-mark" aria-hidden="true" />
          <span className="logo-text">박스제작</span>
        </a>

        <nav className="desktop-nav" aria-label="주요 메뉴">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li
                key={item.id}
                className={`nav-item${openMenu === item.id ? ' is-open' : ''}`}
                onMouseEnter={() => setOpenMenu(item.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className="nav-trigger"
                  aria-expanded={openMenu === item.id}
                  onFocus={() => setOpenMenu(item.id)}
                >
                  {item.label}
                </button>
                <div className="mega-panel" role="region" aria-label={`${item.label} 하위 메뉴`}>
                  <div className="mega-inner container">
                    {item.columns.map((col) => (
                      <div key={col.title} className="mega-col">
                        <h3>{col.title}</h3>
                        <ul>
                          {col.links.map((link) => (
                            <li key={link}>
                              <a href={`#${item.id}`}>{link}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button type="button" className="icon-btn" aria-label="검색">
            <IconSearch />
          </button>
          <button type="button" className="icon-btn" aria-label="장바구니">
            <IconCart />
            <span className="cart-badge">2</span>
          </button>
          <button type="button" className="icon-btn login-btn" aria-label="로그인">
            <IconUser />
            <span className="login-label">로그인</span>
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-drawer-inner">
          <p className="mobile-greeting">안녕하세요, 박스제작입니다</p>
          {navItems.map((item) => (
            <details key={item.id} className="mobile-acc">
              <summary>{item.label}</summary>
              <div className="mobile-acc-body">
                {item.columns.map((col) => (
                  <div key={col.title}>
                    <strong>{col.title}</strong>
                    <ul>
                      {col.links.map((link) => (
                        <li key={link}>
                          <a href={`#${item.id}`} onClick={() => setMobileOpen(false)}>
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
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
