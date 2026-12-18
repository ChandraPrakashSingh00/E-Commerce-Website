// A shopping cart drawn as the letter U. The browser tab uses the same drawing,
// in public/favicon.svg.
export default function Logo() {
  return (
    <span className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
      <svg viewBox="0 0 40 40" className="size-8 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="11" className="fill-marigold" />
        <path
          d="M6.5 9.5H11l1.5 9.5a7 7 0 0 0 7 6h4a7 7 0 0 0 7-6l1.2-7"
          fill="none"
          className="stroke-brand-dark"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g className="fill-brand-dark">
          <circle cx="17" cy="32" r="2.6" />
          <circle cx="26.5" cy="32" r="2.6" />
        </g>
      </svg>
      <span>
        Urban<span className="text-marigold">Cart</span>
      </span>
    </span>
  )
}
