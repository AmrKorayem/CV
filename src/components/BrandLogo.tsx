interface BrandLogoProps {
  compact?: boolean;
}

/**
 * Official "A KORAYEM" metallic monogram mark.
 * To swap in a custom raster/SVG logo file later, replace the <svg> element below with:
 * <img src="/path/to/official-logo.svg" alt="A Korayem Logo" className="h-8 w-auto" />
 */
export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="akSilverGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8F9FA" />
            <stop offset="50%" stopColor="#C5C9CE" />
            <stop offset="100%" stopColor="#8E959E" />
          </linearGradient>
        </defs>
        <rect
          x="1.25"
          y="1.25"
          width="37.5"
          height="37.5"
          rx="8"
          fill="#1B1F25"
          stroke="url(#akSilverGrad)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {/* Stylized A + K with integrated upward zigzag growth arrow motif */}
        <path
          d="M9 28.5L15.5 11.5L19.5 21.5"
          stroke="url(#akSilverGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 22.8H17.3"
          stroke="url(#akSilverGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M22.5 11.5V28.5"
          stroke="url(#akSilverGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M19.5 21.5L23.5 17.5L26.5 20.5L31.5 13.5"
          stroke="#F8F9FA"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.7 13.5H31.5V17.3"
          stroke="#F8F9FA"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 21.5L30.5 28.5"
          stroke="url(#akSilverGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-[0.18em] text-[#F8F9FA]">
          A KORAYEM
        </span>
      )}
    </span>
  );
}
