import mongoose from 'mongoose'

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  percent: { type: Number, required: true, min: 1, max: 100 },
  // To stop a coupon, set this to false in the database.
  active: { type: Boolean, default: true },
})

const Coupon = mongoose.model('Coupon', couponSchema)

export const findActiveCoupon = (code) =>
  Coupon.findOne({ code: String(code).trim().toUpperCase(), active: true })

export default Coupon
