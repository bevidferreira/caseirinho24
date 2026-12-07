interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const dimension =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimension} ${className}`}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0E5A36" />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        stroke="#F2B705"
        strokeWidth="2"
      />
      {/* Roof / Home silhouette representing 'Caseirinho' */}
      <path
        d="M15 30L32 16L49 30"
        stroke="#F2B705"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cloche / Burger dome base */}
      <path
        d="M21 36C21 30.4772 25.9249 26 32 26C38.0751 26 43 30.4772 43 36H21Z"
        fill="#FFFFFF"
      />
      <rect x="18" y="38.5" width="28" height="4" rx="2" fill="#F2B705" />
      <path
        d="M21 45C21 44.4477 21.4477 44 22 44H42C42.5523 44 43 44.4477 43 45V46.5C43 48.1569 41.6569 49.5 40 49.5H24C22.3431 49.5 21 48.1569 21 46.5V45Z"
        fill="#FFFFFF"
      />
      {/* 24 badge accent */}
      <circle cx="48" cy="16" r="7" fill="#F2B705" />
      <text
        x="48"
        y="19"
        textAnchor="middle"
        fill="#093E24"
        fontSize="8.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        24
      </text>
    </svg>
  );
}
