export default function Logo({ variant = 'dark', showTagline = true }) {
  const isLight = variant === 'light';
  const nameColor = isLight ? '#F9F7F3' : '#122033';
  const badgeBg = isLight ? '#1A2D47' : '#122033';
  const taglineColor = isLight ? '#E0AA5B' : '#C2883A';

  return (
    <span className="brand-link" aria-label="The Raleigh Painter">
      <svg
        className="brand-mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" fill={badgeBg} />
        <path
          d="M12 31L32 14L52 31"
          stroke="#C2883A"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 28V49H46V28"
          stroke="#F9F7F3"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 49V36C25 34.3431 26.3431 33 28 33H36C37.6569 33 39 34.3431 39 36V49"
          fill="#C2883A"
          fillOpacity="0.24"
          stroke="#C2883A"
          strokeWidth="2.5"
        />
        <path
          d="M26 24L32 19L38 24"
          stroke="#F9F7F3"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-text">
        <span className="brand-name" style={{ color: nameColor }}>
          The Raleigh Painter
        </span>
        {showTagline && (
          <span className="brand-tagline" style={{ color: taglineColor }}>
            Knightdale &amp; Raleigh, NC
          </span>
        )}
      </span>
    </span>
  );
}
