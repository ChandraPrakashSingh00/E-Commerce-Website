export function StarIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d="M12 2l3 6.5 7 1-5 5 1 7-6-3.5L6 21.5l1-7-5-5 7-1z" />
    </svg>
  )
}

const row = (className) =>
  [1, 2, 3, 4, 5].map((n) => <StarIcon key={n} className={className} />)

export default function Stars({ rating, size = 'size-4' }) {
  return (
    <span
      role="img"
      aria-label={`${Number(rating.toFixed(1))} out of 5 stars`}
      className="relative inline-flex text-line"
    >
      {row(size)}
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden text-star"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {row(size)}
      </span>
    </span>
  )
}
