import { readList } from '../storage'
import { useSaved } from '../useSaved'
import { WishlistContext } from './useWishlist'

// The product IDs saved with the heart button, newest first. There is no login,
// so they are kept in this browser.
export default function WishlistProvider({ children }) {
  const [ids, setIds] = useSaved('wishlist', readList)

  const remove = (gone) =>
    setIds((current) => current.filter((id) => !gone.includes(id)))

  const wishlist = {
    ids,
    remove,
    toggle: (id) =>
      ids.includes(id) ? remove([id]) : setIds((current) => [id, ...current]),
  }

  return <WishlistContext value={wishlist}>{children}</WishlistContext>
}
