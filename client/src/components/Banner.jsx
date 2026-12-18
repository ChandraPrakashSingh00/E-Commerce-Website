import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, categoryPath } from '../categories'
import { formatPrice } from '../formatPrice'
import CategoryPhoto from './CategoryPhoto'

const SECONDS_PER_SLIDE = 6

const heightClass = 'h-[32rem] lg:h-[35rem]'

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Adds live prices and the featured product to each slide. A category that is
// no longer in the store gets no slide.
function buildSlides(categories) {
  return CATEGORIES.flatMap((slide) => {
    const found = categories.find(({ name }) => name === slide.name)
    if (!found) return []
    return {
      ...slide,
      from: found.from,
      product: found.products.find(({ name }) => name === slide.product),
    }
  })
}

function Slide({ slide, active, eager, ...props }) {
  const { name, headline, range, from, product } = slide

  return (
    <div
      className="relative h-full w-full shrink-0 snap-start snap-always overflow-hidden"
      {...props}
    >
      <CategoryPhoto
        category={slide}
        lazy={!eager}
        className={`transition-transform duration-[7000ms] ease-out ${
          active ? 'motion-safe:scale-105' : ''
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 hidden h-52 bg-linear-to-t from-black/85 to-transparent sm:block" />

      <div className="page relative flex h-full flex-col justify-end pb-24 text-white sm:justify-center sm:pb-20">
        <h2 className="max-w-xl text-5xl leading-none font-extrabold text-balance lg:max-w-2xl lg:text-7xl">
          {headline}
        </h2>
        <p className="mt-4 text-lg text-white/90 lg:mt-5 lg:text-xl">
          {range} from {formatPrice(from)}
        </p>
        <Link
          to={categoryPath(name)}
          className="mt-6 inline-flex w-fit items-center rounded-full bg-marigold px-7 py-3.5 font-semibold text-brand-dark transition-colors hover:bg-white focus-visible:outline-white lg:mt-8"
        >
          Shop {name.toLowerCase()}
        </Link>

        {product && (
          <Link
            to={`/product/${product._id}`}
            className="absolute right-6 bottom-24 hidden items-center gap-3.5 rounded-2xl bg-white p-2.5 pr-6 text-ink shadow-lg transition-transform focus-visible:outline-white motion-safe:hover:-translate-y-1 md:flex"
          >
            <img
              src={product.image}
              alt=""
              width="64"
              height="64"
              className="studio size-16 rounded-xl object-contain p-1.5"
            />
            <span>
              <span className="block text-sm">{product.name}</span>
              <span className="block text-lg font-bold">
                {formatPrice(product.price)}
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  )
}

function ControlButton({ label, path, className = '', onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-10 place-items-center rounded-full border border-white/50 bg-black/40 text-white transition-colors hover:bg-white hover:text-brand-dark focus-visible:outline-white ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    </button>
  )
}

// A banner that keeps sliding on its own. The line over the current category
// fills up, and when it is full the next slide comes. It waits while the
// pointer, a finger or the keyboard is on it, and can be paused.
export default function Banner({ categories }) {
  const track = useRef(null)
  const settleTimer = useRef(null)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const [busy, setBusy] = useState(false)

  const slides = categories ? buildSlides(categories) : []
  const count = slides.length

  const scrollTo = useCallback((index, behavior) => {
    track.current.scrollTo({
      left: index * track.current.clientWidth,
      behavior: behavior ?? (reducedMotion() ? 'instant' : 'smooth'),
    })
  }, [])

  const getPosition = () =>
    Math.round(track.current.scrollLeft / track.current.clientWidth)

  // A copy of the first slide sits after the last one. Sliding on to the copy
  // and then jumping to the real first slide makes the loop look endless.
  function move(step) {
    let from = getPosition()
    if (step > 0 && from === count) {
      from = 0
      scrollTo(from, 'instant')
    }
    if (step < 0 && from === 0) {
      from = count
      scrollTo(from, 'instant')
    }
    scrollTo(from + step)
  }

  function handleScroll() {
    setCurrent(getPosition() % count)
    clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => {
      if (track.current && getPosition() === count) scrollTo(0, 'instant')
    }, 150)
  }

  if (!categories) {
    return <div aria-hidden="true" className={`bg-brand-dark ${heightClass}`} />
  }
  if (count === 0) return null

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured categories"
      className={`relative bg-brand-dark ${heightClass}`}
      onPointerEnter={(event) => setBusy(event.pointerType === 'mouse')}
      onPointerLeave={() => setBusy(false)}
      onTouchStart={() => setBusy(true)}
      onTouchEnd={() => setBusy(false)}
      onTouchCancel={() => setBusy(false)}
      onFocus={(event) => setBusy(event.target.matches(':focus-visible'))}
      onBlur={() => setBusy(false)}
    >
      <div
        ref={track}
        onScroll={handleScroll}
        className="flex h-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
      >
        {slides.map((slide, index) => (
          <Slide
            key={slide.name}
            slide={slide}
            active={index === current}
            // Load the next slide's photo before it slides in.
            eager={index <= current + 1}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
          />
        ))}
        {count > 1 && <Slide slide={slides[0]} active={current === 0} inert />}
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0">
          <div className="page flex items-center gap-5 pb-5 sm:gap-8 sm:pb-6">
            <div className="flex flex-1 gap-2 sm:gap-4">
              {slides.map(({ name }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-label={`Go to slide ${index + 1}, ${name}`}
                  aria-current={index === current}
                  onClick={() => scrollTo(index)}
                  className="flex-1 py-3 text-left text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-white aria-current:text-white"
                >
                  <span className="block h-0.75 overflow-hidden rounded-full bg-white/40">
                    {index === current && (
                      <span
                        className={`block h-full origin-left rounded-full bg-white ${playing ? 'animate-fill' : ''}`}
                        style={{
                          animationDuration: `${SECONDS_PER_SLIDE}s`,
                          animationPlayState: busy ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => move(1)}
                      />
                    )}
                  </span>
                  <span className="mt-2 hidden sm:block">{name}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <ControlButton
                label={playing ? 'Pause slides' : 'Play slides'}
                path={playing ? 'M9 6v12M15 6v12' : 'M8 5l10 7-10 7z'}
                onClick={() => setPlaying(!playing)}
              />
              <ControlButton
                label="Previous slide"
                path="M15 5l-7 7 7 7"
                className="max-sm:hidden"
                onClick={() => move(-1)}
              />
              <ControlButton
                label="Next slide"
                path="M9 5l7 7-7 7"
                className="max-sm:hidden"
                onClick={() => move(1)}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
