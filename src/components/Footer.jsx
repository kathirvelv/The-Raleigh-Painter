import { Link } from 'react-router-dom';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="The Raleigh Painter Home">
              <Logo variant="light" />
            </Link>
            <p style={{ marginTop: '1.15rem', maxWidth: '380px', fontSize: '0.94rem' }}>
              <a
                href={BUSINESS_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <span>{BUSINESS_INFO.fullName}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </p>
            <p style={{ marginTop: '0.65rem', maxWidth: '380px', fontSize: '0.88rem', color: '#94A3B8' }}>
              High-end residential interior &amp; exterior craftsmanship, meticulous prep work, and
              premium Sherwin-Williams coatings across the Triangle.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Contact &amp; Hours</h3>
            <ul className="footer-list">
              <li className="footer-item">
                <Phone size={16} className="footer-item-icon" aria-hidden="true" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Phone</div>
                  <a href={BUSINESS_INFO.phoneHref} className="footer-link" style={{ fontWeight: 600 }}>
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="footer-item">
                <MapPin size={16} className="footer-item-icon" aria-hidden="true" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Service Areas</div>
                  <span>{BUSINESS_INFO.serviceAreas}</span>
                </div>
              </li>
              <li className="footer-item">
                <Clock size={16} className="footer-item-icon" aria-hidden="true" />
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Hours</div>
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-list">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS_INFO.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <span>Google 5-Star Profile</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {CURRENT_YEAR} {BUSINESS_INFO.fullName}. All rights reserved.</p>
          <p>Licensed &amp; Fully Insured • Sherwin-Williams Partner Craftsmanship</p>
        </div>
      </div>
    </footer>
  );
}
