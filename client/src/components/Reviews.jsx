import { formatDate } from '../formatDate'
import ReviewForm from './ReviewForm'
import Stars from './Stars'

function RatingSummary({ average, reviews }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="font-display text-6xl font-extrabold tracking-tight">
          {average.toFixed(1)}
        </span>
        <div>
          <Stars rating={average} size="size-5" />
          <p className="text-sm text-muted">
            {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
          </p>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = reviews.filter((r) => r.rating === stars).length
          return (
            <li key={stars} className="flex items-center gap-3">
              <span className="w-12">{stars} star</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-tile">
                <span
                  className="block h-full rounded-full bg-star"
                  style={{ width: `${(count / reviews.length) * 100}%` }}
                />
              </span>
              <span className="w-6 text-right text-muted">{count}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Reviews({ productId, reviews, average, onAdded }) {
  return (
    <section id="reviews" className="mt-16 scroll-mt-28 lg:mt-20">
      <h2 className="text-3xl font-extrabold lg:text-4xl">Reviews</h2>
      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="space-y-8">
          {reviews.length > 0 && (
            <RatingSummary average={average} reviews={reviews} />
          )}
          <ReviewForm productId={productId} onAdded={onAdded} />
        </div>

        {reviews.length === 0 ? (
          <p className="text-lg text-muted">
            No reviews yet. Be the first to write one.
          </p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {reviews.map((review) => (
              <li key={review._id} className="py-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Stars rating={review.rating} />
                  <span className="font-semibold break-words">
                    {review.name}
                  </span>
                  <span className="text-sm text-muted">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
                <p className="mt-2 max-w-prose break-words whitespace-pre-line">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
