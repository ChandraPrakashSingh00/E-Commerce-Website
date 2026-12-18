import { Router } from 'express'
import Coupon, { findActiveCoupon } from '../models/Coupon.js'

const router = Router()

const toPublic = ({ code, percent }) => ({ code, percent })

// GET /api/coupons  -> every coupon that works now, to show in the cart
router.get('/', async (req, res) => {
  const coupons = await Coupon.find({ active: true }).sort({ percent: 1 })
  res.json(coupons.map(toPublic))
})

// GET /api/coupons/SAVE10
router.get('/:code', async (req, res) => {
  const coupon = await findActiveCoupon(req.params.code)
  if (!coupon) {
    return res.status(404).json({ message: 'This coupon code is not valid' })
  }
  res.json(toPublic(coupon))
})

export default router
