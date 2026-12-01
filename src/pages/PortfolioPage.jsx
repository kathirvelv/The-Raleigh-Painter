import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Maximize2, Phone, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  PORTFOLIO_CATEGORIES,
  SIGNATURE_PROCESS_STEPS,
} from '../data/siteData';

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const activeFilter =
    paramCategory && PORTFOLIO_CATEGORIES.some((c) => c.id === paramCategory)
      ? paramCategory
      : 'all';
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFilterChange = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const visibleCategories =
    activeFilter === 'all'
      ? PORTFOLIO_CATEGORIES
      : PORTFOLIO_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="eyebrow" style={{ color: '#E0AA5B' }}>
            Interior &amp; Exterior Painting
          </div>
          <h1 className="page-hero-title">Premium Room-by-Room Photo Portfolio</h1>
          <p className="page-hero-subtitle">
            Proof of the precision, depth, and structural quality we bring to every wall, ceiling,
            and trim piece.
          </p>
        </div>
      </section>

      {/* PORTFOLIO CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Portfolio categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              className={`filter-pill ${activeFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => handleFilterChange('all')}
            >
              All Categories
            </button>
            {PORTFOLIO_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === category.id}
                className={`filter-pill ${activeFilter === category.id ? 'is-active' : ''}`}
                onClick={() => handleFilterChange(category.id)}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visibleCategories.map((category) => (
              <article key={category.id} className="card portfolio-card">
                <div className="portfolio-media">
                  <img src={category.image} alt={category.imageAlt} loading="lazy" />
                  <span className="portfolio-tag">
                    0{PORTFOLIO_CATEGORIES.findIndex((c) => c.id === category.id) + 1} •{' '}
                    {category.shortLabel}
                  </span>
                </div>

                <div className="portfolio-body">
                  <h2 className="card-title" style={{ fontSize: '1.45rem' }}>
                    {category.title}
                  </h2>
                  <p className="card-text" style={{ marginBottom: '1.15rem' }}>
                    {category.description}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      margin: '0 0 1.25rem',
                      padding: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                    }}
                  >
                    {category.highlights.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.55rem',
                          fontSize: '0.9rem',
                          color: 'var(--text-body)',
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="#C2883A"
                          style={{ flexShrink: 0, marginTop: '3px' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="portfolio-specs">
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {category.finishSpec}
                    </span>
                    <button
                      type="button"
                      className="text-link"
                      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                      onClick={() => setSelectedProject(category)}
                    >
                      <Maximize2 size={14} aria-hidden="true" />
                      <span>Inspect Details</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE SIGNATURE PROCESS */}
      <section className="section section--navy">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow" style={{ color: '#E0AA5B' }}>
              The Signature Process
            </div>
            <h2 className="section-title">Our Multi-Step Painting Standard</h2>
            <p className="section-subtitle">
              Consistent preparation, jobsite protection, and elite Sherwin-Williams application from
              consultation to final walkthrough.
            </p>
          </div>

          <div className="grid-4">
            {SIGNATURE_PROCESS_STEPS.map((item) => (
              <article key={item.step} className="process-step-card">
                <div className="process-step-num">Step {item.step}</div>
                <h3 className="process-step-title">{item.title}</h3>
                <p className="process-step-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section section--alt">
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <div className="eyebrow">Ready to Transform Your Home?</div>
          <h2 className="section-title">Request Your Preliminary Virtual Estimate</h2>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            Share your project details and optional room photos online — skip the early in-home
            sales visit and receive a clear, transparent estimate.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.9rem',
            }}
          >
            <Link to="/free-estimate" className="btn btn--primary btn--lg">
              <span>Get a Virtual Estimate</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--outline-dark btn--lg">
              <Phone size={17} aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-media">
              <img src={selectedProject.image} alt={selectedProject.imageAlt} />
              <button
                type="button"
                className="modal-close"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-content">
              <div className="eyebrow">{selectedProject.shortLabel}</div>
              <h3 id="portfolio-modal-title" style={{ fontSize: '1.7rem', marginBottom: '0.75rem' }}>
                {selectedProject.title}
              </h3>
              <p className="card-text" style={{ marginBottom: '1.25rem' }}>
                {selectedProject.description}
              </p>
              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                Coating Specification: {selectedProject.finishSpec}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Link
                  to="/free-estimate"
                  className="btn btn--primary"
                  onClick={() => setSelectedProject(null)}
                >
                  <span>Request Estimate for Similar Project</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
