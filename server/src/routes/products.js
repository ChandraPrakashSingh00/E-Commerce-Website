import { Router } from 'express'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import Review from '../models/Review.js'

const router = Router()

const SORTS = {
  newest: { createdAt: -1, _id: 1 },
  'price-low': { price: 1, _id: 1 },
  'price-high': { price: -1, _id: 1 },
}

// Adds rating: { average, count } to each product, worked out from its reviews.
async function withRatings(products) {
  const ratings = await Review.aggregate([
    { $match: { product: { $in: products.map((p) => p._id) } } },
    {
      $group: {
        _id: '$product',
        average: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ])
  const byProduct = new Map(ratings.map((r) => [String(r._id), r]))

  return products.map((product) => {
    const { average = 0, count = 0 } = byProduct.get(product.id) ?? {}
    return { ...product.toObject(), rating: { average, count } }
  })
}

// Runs for every route with :id, so each one can use req.product.
router.param('id', async (req, res, next, id) => {
  const product =
    mongoose.isObjectIdOrHexString(id) && (await Product.findById(id))
  if (!product) return res.status(404).json({ message: 'Product not found' })
  req.product = product
  next()
})

// GET /api/products?search=&category=&minPrice=&maxPrice=&sort=&ids=
router.get('/', async (req, res) => {
  const { search, category, minPrice, maxPrice, sort, ids } = req.query
  const filter = {}

  if (search) {
    // Every word must appear in the name or the category, in any order.
    filter.$and = String(search)
      .trim()
      .split(/\s+/)
      .map((word) => {
        const pattern = new RegExp(RegExp.escape(word), 'i')
        return { $or: [{ name: pattern }, { category: pattern }] }
      })
  }
  if (category) filter.category = String(category)
  if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) }
  if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) }
  if (ids) filter._id = { $in: String(ids).split(',') }

  const sortBy = Object.hasOwn(SORTS, sort) ? SORTS[sort] : SORTS.newest
  res.json(await withRatings(await Product.find(filter).sort(sortBy)))
})

router.get('/categories', async (req, res) => {
  // Each category with its lowest price and its products, for the banner.
  const categories = await Product.aggregate([
    { $sort: { _id: 1 } },
    {
      $group: {
        _id: '$category',
        from: { $min: '$price' },
        products: {
          $push: { _id: '$_id', name: '$name', price: '$price', image: '$image' },
        },
      },
    },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, name: '$_id', from: 1, products: 1 } },
  ])
  res.json(categories)
})

// GET /api/products/:id  -> the product with all its reviews, newest first
router.get('/:id', async (req, res) => {
  const reviews = await Review.find({ product: req.product._id }).sort({
    createdAt: -1,
    _id: -1,
  })
  res.json({ ...req.product.toObject(), reviews })
})

// POST /api/products/:id/reviews  { name, rating, comment }
router.post('/:id/reviews', async (req, res) => {
  const { name, rating, comment } = req.body ?? {}
  const review = await Review.create({
    product: req.product._id,
    name,
    rating,
    comment,
  })
  res.status(201).json(review)
})

export default router
