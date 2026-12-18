import { useState } from 'react'
import { createReview } from '../api'
import Field from './Field'
import { StarIcon } from './Stars'

function RatingInput({ value, onChange }) {
  const [hovered, setHovered] = useState(0)

  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">Your rating</legend>
      <div className="-ml-1 flex" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((stars) => (
          <label
            key={stars}
            onMouseEnter={() => setHovered(stars)}
            className={`relative rounded-lg p-1 has-focus-visible:outline-2 has-focus-visible:outline-brand ${
              stars <= (hovered || value) ? 'text-star' : 'text-gray-300'
            }`}
          >
            <input
              type="radio"
              name="rating"
              value={stars}
              required
              checked={value === stars}
              onChange={() => onChange(stars)}
              aria-label={stars === 1 ? '1 star' : `${stars} stars`}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <StarIcon className="size-8" />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ReviewForm({ productId, onAdded }) {
  const [rating, setRating] = useState(0)
  const [status, setStatus] = useState('idle') // idle, sending or sent
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { name, comment } = Object.fromEntries(new FormData(form))
    setStatus('sending')
    setError(null)

    try {
      await createReview(productId, { name, rating, comment })
      form.reset()
      setRating(0)
      setStatus('sent')
      onAdded()
    } catch (err) {
      setError(err.message)
      setStatus('idle')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-tile p-6">
      <h3 className="mb-4 font-display text-xl font-bold">Write a review</h3>
      <fieldset disabled={status === 'sending'} className="space-y-4">
        <RatingInput value={rating} onChange={setRating} />
        <Field label="Your name" name="name" autoComplete="name" maxLength={60} />
        <Field
          as="textarea"
          label="Your review"
          name="comment"
          rows={4}
          maxLength={1000}
        />
        <button type="submit" className="btn-primary w-full">
          {status === 'sending' ? 'Posting…' : 'Post review'}
        </button>
      </fieldset>
      <div aria-live="polite">
        {status === 'sent' && (
          <p className="mt-4 rounded-xl bg-tint-sage px-4 py-2 text-sm">
            Thank you. Your review has been posted.
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-800">
            {error}
          </p>
        )}
      </div>
    </form>
  )
}
