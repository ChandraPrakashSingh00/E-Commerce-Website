import { Router } from 'express'
import { findActiveCoupon } from '../models/Coupon.js'
import Order, { MAX_QUANTITY } from '../models/Order.js'
import Product from '../models/Product.js'

const router = Router()

// GET /api/orders?tokens=a,b,c  -> the orders that have these secret tokens
router.get('/', async (req, res) => {
  const tokens = String(req.query.tokens ?? '')
    .split(',')
    .filter(Boolean)
  const orders = await Order.find({ token: { $in: tokens } })
    .select('+token')
    .sort({ createdAt: -1 })
  res.json(orders)
})

const isValidItem = (item) =>
  typeof item?.productId === 'string' &&
  Number.isInteger(item.quantity) &&
  item.quantity >= 1 &&
  item.quantity <= MAX_QUANTITY

async function returnStock(items) {
  for (const { product, quantity } of items) {
    await Product.updateOne({ _id: product }, { $inc: { stock: quantity } })
  }
}

// Takes every item out of stock, or none of them. Returns the item that ran
// short, if any. The check and the change are one step in the database, so two
// customers can never both buy the last piece.
async function takeStock(items) {
  const taken = []
  for (const item of items) {
    const { modifiedCount } = await Product.updateOne(
      { _id: item.product, stock: { $gte: item.quantity } },
      { $inc: { stock: -item.quantity } },
    )
    if (modifiedCount === 0) {
      await returnStock(taken)
      return item
    }
    taken.push(item)
  }
}

// POST /api/orders
// { customer, items: [{ productId, quantity }], couponCode, total }
router.post('/', async (req, res) => {
  const { customer, items, couponCode, total } = req.body ?? {}

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Your cart is empty' })
  }
  if (!items.every(isValidItem)) {
    return res
      .status(400)
      .json({ message: `Quantity must be between 1 and ${MAX_QUANTITY}` })
  }

  // Prices always come from the database, never from the browser.
  const products = await Product.find({
    _id: { $in: items.map((item) => item.productId) },
  })
  const productsById = new Map(products.map((p) => [p.id, p]))

  if (items.some((item) => !productsById.has(item.productId))) {
    return res.status(409).json({
      message: 'Some products are no longer available. Please check your cart.',
    })
  }

  const orderItems = items.map(({ productId, quantity }) => {
    const { _id, name, category, image, price } = productsById.get(productId)
    return { product: _id, name, category, image, price, quantity }
  })
  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const coupon = couponCode ? await findActiveCoupon(couponCode) : null
  if (couponCode && !coupon) {
    return res.status(409).json({
      message: 'This coupon is no longer valid. Please check the new total.',
    })
  }
  // The cart works out the discount in the same way, see CartProvider.jsx.
  const discount = Math.round((subtotal * (coupon?.percent ?? 0)) / 100)
  const orderTotal = subtotal - discount

  if (total !== orderTotal) {
    return res.status(409).json({
      message: 'Some prices have changed. Please check the new total.',
    })
  }

  const order = new Order({
    customer,
    items: orderItems,
    couponCode: coupon?.code,
    discount,
    total: orderTotal,
  })
  await order.validate() // wrong delivery details must not touch the stock

  const shortItem = await takeStock(orderItems)
  if (shortItem) {
    return res.status(409).json({
      message: `There is not enough stock of ${shortItem.name}. Please check your cart.`,
    })
  }
  try {
    await order.save()
  } catch (err) {
    await returnStock(orderItems)
    throw err
  }
  res.status(201).json(order)
})

export default router
