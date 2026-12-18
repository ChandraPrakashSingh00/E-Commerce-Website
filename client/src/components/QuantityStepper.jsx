const buttonClass =
  'grid size-9 place-items-center rounded-full text-xl leading-none text-brand transition-colors hover:bg-tile disabled:text-gray-300 disabled:hover:bg-transparent'

export default function QuantityStepper({
  name,
  quantity,
  min = 1,
  max,
  onChange,
}) {
  return (
    <div
      role="group"
      aria-label={`Quantity of ${name}`}
      className="inline-flex h-10 items-center rounded-full border border-brand bg-white"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={() => onChange(Math.min(quantity - 1, max))}
        className={buttonClass}
      >
        −
      </button>
      <span
        aria-live="polite"
        className="min-w-7 flex-1 text-center font-semibold tabular-nums"
      >
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className={buttonClass}
      >
        +
      </button>
    </div>
  )
}
