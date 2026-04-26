type CartAddGlyphProps = {
  size?: "sm" | "md";
  className?: string;
};

export function CartAddGlyph({ size = "sm", className = "" }: CartAddGlyphProps) {
  const icon = size === "md" ? "h-5 w-5" : "h-4 w-4";
  const plus = size === "md" ? "text-sm" : "text-xs";

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <span className={`inline-flex ${icon}`}>
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
          <path
            d="M7 7h14l-1.5 9H8.5L6 4H3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="20" r="1.4" fill="currentColor" />
          <circle cx="18" cy="20" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className={`inline-flex items-center justify-center font-semibold leading-none text-[#f3dec0] ${plus}`} aria-hidden="true">
        +
      </span>
    </span>
  );
}
