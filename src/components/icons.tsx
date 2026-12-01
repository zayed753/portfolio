/** Renders reliably across system fonts (avoids missing-glyph “squares” for ↗). */
export function ExternalLinkIcon({
  className = "ml-1 inline-block size-[0.7em] shrink-0 translate-y-px opacity-90",
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
    >
      <path
        d="M1.5 8.5L8.5 1.5M8.5 1.5H3.5M8.5 1.5V6.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
