import Message from './Message'

export default function LoadError({ title, error, onRetry }) {
  return (
    <Message
      title={title}
      action={
        <button type="button" className="btn-primary" onClick={onRetry}>
          Try again
        </button>
      }
    >
      {error.message}
    </Message>
  )
}
