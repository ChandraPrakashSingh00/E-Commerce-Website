import { Link } from 'react-router-dom'
import Message from './Message'

export default function EmptyCart() {
  return (
    <main>
      <Message
        title="Your cart is empty"
        action={
          <Link to="/" className="btn-primary">
            See all products
          </Link>
        }
      >
        Products you add will show up here.
      </Message>
    </main>
  )
}
