import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  ScrollRestoration,
} from 'react-router-dom'
import CartProvider from './cart/CartProvider'
import Footer from './components/Footer'
import Header from './components/Header'
import Message from './components/Message'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import OrderDetail from './pages/OrderDetail'
import Orders from './pages/Orders'
import Product from './pages/Product'
import Wishlist from './pages/Wishlist'
import WishlistProvider from './wishlist/WishlistProvider'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Outlet />
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

const notFound = (
  <Message
    title="Page not found"
    action={
      <Link to="/" className="btn-primary">
        See all products
      </Link>
    }
  />
)

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/cart', element: <Cart /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/product/:id', element: <Product /> },
      { path: '/wishlist', element: <Wishlist /> },
      { path: '/orders', element: <Orders /> },
      { path: '/orders/:token', element: <OrderDetail /> },
      { path: '*', element: notFound },
    ],
  },
])

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <RouterProvider router={router} />
      </WishlistProvider>
    </CartProvider>
  )
}
