import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import ReviewCarousel from '../components/ReviewCarousel';
import {
  BUSINESS_INFO,
  RESIDENTIAL_SERVICES,
  VALUE_PROPOSITION_POINTS,
} from '../data/siteData';

const VALUE_ICONS = {
  insured: ShieldCheck,
  materials: Paintbrush,
  prep: Sparkles,
};

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-home">
        <div className="hero-bg-media">
          <img
            src="/images/hero-interior.jpg"
            alt="Sunlit luxury living room with freshly painted warm-white walls and crown molding in Raleigh, NC"
          />
          <div className="hero-bg-overlay" />
        </div>

        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <Award size={14} aria-hidden="true" />
              <span>Knightdale &amp; Raleigh Residential Specialists</span>
            </div>

            <h1 className="hero-title">
              Premium Interior &amp; Exterior Painting in Knightdale &amp; Raleigh, NC
            </h1>

            <p className="hero-subtitle">
              Transforming homes with high-end craftsmanship, meticulous prep work, and premium
              Sherwin-Williams finishes that last.
            </p>

            <div className="hero-cta-group">
              <Link to="/free-estimate" className="btn btn--primary btn--lg">
                <span>Request a Virtual Estimate</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/interior-exterior-painting" className="btn btn--outline-light btn--lg">
                <span>View Our Work Portfolio</span>
              </Link>
            </div>
          </div>

          <aside className="hero-trust-card" aria-label="Craftsmanship highlights">
            <div className="hero-trust-header">
              <div>
                <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#E0AA5B', fontWeight: 700 }}>
                  5-Star Reputation
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.08rem', color: '#FFFFFF', marginTop: '2px' }}>
                  Triangle Craftsmanship Standard
                </div>
              </div>
              <div className="stars-row" aria-label="5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={15} fill="#F5B942" stroke="#F5B942" aria-hidden="true" />
                ))}
              </div>
            </div>

            <ul className="hero-trust-list">
              <li className="hero-trust-item">
                <CheckCircle2 size={18} className="hero-trust-icon" aria-hidden="true" />
                <span>Licensed &amp; Fully Insured residential painting contractor</span>
              </li>
              <li className="hero-trust-item">
                <CheckCircle2 size={18} className="hero-trust-icon" aria-hidden="true" />
                <span>Exclusive Sherwin-Williams premium paint &amp; warranty specs</span>
              </li>
              <li className="hero-trust-item">
                <CheckCircle2 size={18} className="hero-trust-icon" aria-hidden="true" />
                <span>Extensive sanding, crisp taping &amp; daily jobsite cleanups</span>
              </li>
              <li className="hero-trust-item">
                <CheckCircle2 size={18} className="hero-trust-icon" aria-hidden="true" />
                <span>Fast, transparent Virtual Estimates — skip early sales visits</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <div className="eyebrow">The Raleigh Painter Difference</div>
            <h2 className="section-title">
              Why Triangle Homeowners Choose{' '}
              <a
                href={BUSINESS_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-brand-link"
              >
                The Raleigh Painter
              </a>
            </h2>
          </div>

          <div className="grid-3">
            {VALUE_PROPOSITION_POINTS.map((point) => {
              const IconComponent = VALUE_ICONS[point.id];
              return (
                <article key={point.id} className="card">
                  <div className="icon-box">
                    <IconComponent size={25} aria-hidden="true" />
                  </div>
                  <h3 className="card-title">{point.title}</h3>
                  <p className="card-text">{point.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PREMIUM WARRANTY HIGHLIGHTS */}
      <section className="section section--alt" style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.25rem)' }}>
        <div className="container">
          <div className="warranty-panel">
            <div>
              <div className="eyebrow" style={{ color: '#E0AA5B' }}>
                Structural Peace of Mind
              </div>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Backed by Premium Paint Warranties
              </h2>
              <p style={{ fontSize: '1.03rem', lineHeight: 1.72 }}>
                We don&apos;t just paint; we protect. Because we strictly adhere to rigorous
                multi-step surface preparation and application standards, our work features premium
                Sherwin-Williams paint warranty specs. Enjoy absolute peace of mind knowing your
                stunning new finish is structurally backed to endure the elements.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <Link to="/interior-exterior-painting" className="btn btn--primary">
                  <span>Explore Our Multi-Step Standard</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="warranty-specs">
              <div className="warranty-spec-row">
                <ShieldCheck size={20} color="#E0AA5B" aria-hidden="true" />
                <span>Sherwin-Williams Premium Coating Specs</span>
              </div>
              <div className="warranty-spec-row">
                <ShieldCheck size={20} color="#E0AA5B" aria-hidden="true" />
                <span>Rigorous Multi-Step Surface Preparation</span>
              </div>
              <div className="warranty-spec-row">
                <ShieldCheck size={20} color="#E0AA5B" aria-hidden="true" />
                <span>UV, Moisture &amp; NC Humidity Defense</span>
              </div>
              <div className="warranty-spec-row">
                <ShieldCheck size={20} color="#E0AA5B" aria-hidden="true" />
                <span>Rich Color Retention &amp; Washability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow">Residential Craftsmanship</div>
            <h2 className="section-title">High-Value Residential Specialties</h2>
            <p className="section-subtitle">
              Tailored interior, exterior, cabinet, and drywall solutions crafted for discerning
              homeowners across Knightdale, Raleigh, and the Triangle.
            </p>
          </div>

          <div className="grid-4">
            {RESIDENTIAL_SERVICES.map((service) => (
              <article key={service.number} className="card service-card">
                <div className="service-card-num">SERVICE {service.number}</div>
                <h3 className="card-title">{service.title}</h3>
                <p className="card-text">{service.description}</p>
                <div className="service-card-footer">
                  <Link
                    to={`/interior-exterior-painting?category=${service.categoryFilter}`}
                    className="text-link"
                  >
                    <span>See Work Examples</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / TRUST */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center">
            <div className="eyebrow">Verified Homeowner Feedback</div>
            <h2 className="section-title">Trusted with a 5-Star Local Reputation</h2>
          </div>

          <ReviewCarousel />

          <div
            style={{
              marginTop: '2.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
            }}
          >
            <Link to="/free-estimate" className="btn btn--primary btn--lg">
              <span>Request a Virtual Estimate</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--navy btn--lg">
              <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
