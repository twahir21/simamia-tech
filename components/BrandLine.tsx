interface Props {
  /** Path in a 100 x 100 box that is stretched over the parent. */
  d: string;
  /** Reveal class from globals.css: line-down, line-right or hero-line. */
  reveal?: string;
  className?: string;
}

/**
 * One segment of the line that runs down the page. Each section draws its own
 * segment. A segment must start at the x where the previous section's ended.
 */
export function BrandLine({ d, reveal = "line-down", className = "" }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${reveal} ${className}`}
    >
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeLinecap="butt"
        vectorEffect="non-scaling-stroke"
        className="[stroke-width:3] lg:[stroke-width:5]"
      />
    </svg>
  );
}

/** x of the straight line in the left margin, in percent of the page width. */
export const RAIL = { small: 2.7, large: 4 };

export function RailLine({ reveal, className = "" }: { reveal?: string; className?: string }) {
  return (
    <>
      <BrandLine d={`M${RAIL.small} 0V100`} reveal={reveal} className={`lg:hidden ${className}`} />
      <BrandLine d={`M${RAIL.large} 0V100`} reveal={reveal} className={`max-lg:hidden ${className}`} />
    </>
  );
}
