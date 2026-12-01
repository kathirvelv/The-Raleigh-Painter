import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../data/siteData';

export default function ReviewCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? GOOGLE_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === GOOGLE_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const currentReview = GOOGLE_REVIEWS[activeIndex];

  return (
    <div className="carousel-shell" role="region" aria-label="Google 5-Star Reviews">
      <div className="carousel-topbar">
        <div className="google-badge">
          <div className="google-pill">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.02c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.76-2.11-6.7-4.95H1.29v3.11A12 12 0 0 0 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.3 14.27A7.2 7.2 0 0 1 4.92 12c0-.79.14-1.56.38-2.27V6.62H1.29A12 12 0 0 0 0 12c0 1.93.46 3.76 1.29 5.38l4.01-3.11Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l4.01 3.11c.94-2.84 3.58-4.96 6.7-4.96Z"
              />
            </svg>
            <span>Google Verified 5-Star Rating</span>
          </div>

          <div className="stars-row" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} size={16} fill="#F5B942" stroke="#F5B942" aria-hidden="true" />
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={handlePrev}
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="carousel-btn"
            onClick={handleNext}
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="review-slide" aria-live="polite">
        <Quote size={34} color="#C2883A" aria-hidden="true" />
        <blockquote className="review-quote" style={{ margin: 0 }}>
          &ldquo;{currentReview.quote}&rdquo;
        </blockquote>

        <div className="review-meta">
          <div>
            <div className="review-author">— {currentReview.author}</div>
            <div className="review-verified">
              {currentReview.service} • {currentReview.location}
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>View Local Google Profile</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="carousel-dots" role="tablist" aria-label="Review slides">
        {GOOGLE_REVIEWS.map((review, index) => (
          <button
            key={review.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show review ${index + 1}`}
            className={`carousel-dot ${index === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
