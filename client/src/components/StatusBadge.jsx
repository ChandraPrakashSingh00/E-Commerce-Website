const COLORS = {
  Placed: 'bg-tint-butter',
  Packed: 'bg-tint-lilac',
  Shipped: 'bg-tint-sky',
  Delivered: 'bg-tint-sage',
  Cancelled: 'bg-tint-peach',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${COLORS[status] ?? 'bg-tile'}`}
    >
      {status}
    </span>
  )
}
