import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" aria-label="The Raleigh Painter Home">
            <Logo variant="dark" />
          </Link>

          <nav className="header-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="header-phone"
              aria-label={`Call Now ${BUSINESS_INFO.phoneDisplay}`}
            >
              <Phone size={16} className="header-phone-icon" aria-hidden="true" />
              <span className="header-phone-label">Call Now:</span>
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <Link to="/free-estimate" className="btn btn--primary btn--sm">
              Get a Virtual Estimate
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav-list" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-drawer-actions">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="btn btn--outline-dark"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} aria-hidden="true" />
            <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <Link
            to="/free-estimate"
            className="btn btn--primary"
            onClick={() => setMenuOpen(false)}
          >
            <span>Get a Virtual Estimate</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
