const STEPS = ['Placed', 'Packed', 'Shipped', 'Delivered']

export default function OrderTracker({ status }) {
  const current = STEPS.indexOf(status)

  return (
    <ol className="grid grid-cols-4">
      {STEPS.map((step, index) => {
        const done = index <= current
        return (
          <li
            key={step}
            aria-current={index === current ? 'step' : undefined}
            className={`relative flex flex-col items-center gap-2 text-sm before:absolute before:top-3.5 before:right-[calc(50%+1.25rem)] before:h-1 before:w-[calc(100%-2.5rem)] before:rounded-full first:before:hidden ${
              done
                ? 'font-semibold before:bg-brand'
                : 'text-muted before:bg-line'
            }`}
          >
            <span
              className={`relative grid size-8 place-items-center rounded-full ${
                done
                  ? 'bg-brand text-white'
                  : 'border-2 border-line bg-white'
              }`}
            >
              {done && (
                <svg
                  viewBox="0 0 24 24"
                  className="size-4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              )}
            </span>
            {step}
          </li>
        )
      })}
    </ol>
  )
}
