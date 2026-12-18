import { randomBytes } from 'node:crypto'
import mongoose from 'mongoose'

export const MAX_QUANTITY = 10

// To move an order along, change its status in the database.
const STATUSES = ['Placed', 'Packed', 'Shipped', 'Delivered', 'Cancelled']

// Product details are copied into the order, so an old order stays correct
// even if the product is changed or deleted later.
const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    name: { type: String, required: true },
    category: String,
    image: String,
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1, max: MAX_QUANTITY },
  },
  { _id: false },
)

const requiredText = (label, maxlength) => ({
  type: String,
  trim: true,
  required: [true, `${label} is required`],
  maxlength: [maxlength, `${label} is too long`],
})

const customerSchema = new mongoose.Schema(
  {
    name: requiredText('Full name', 100),
    phone: {
      ...requiredText('Mobile number', 10),
      match: [/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'],
    },
    address: requiredText('Address', 300),
    city: requiredText('City', 100),
    pincode: {
      ...requiredText('PIN code', 6),
      match: [/^[1-9]\d{5}$/, 'Enter a valid 6-digit PIN code'],
    },
  },
  { _id: false },
)

const orderSchema = new mongoose.Schema(
  {
    customer: {
      type: customerSchema,
      required: [true, 'Delivery details are required'],
    },
    items: { type: [orderItemSchema], required: true },
    couponCode: String,
    discount: { type: Number, default: 0, min: 0 }, // from the coupon
    total: { type: Number, required: true, min: 0 }, // after the discount
    status: { type: String, enum: STATUSES, default: 'Placed' },
    // There is no login, and an order holds a name, phone and address. This
    // secret is given only to the browser that placed the order, so nobody can
    // open it by guessing an order ID.
    token: {
      type: String,
      default: () => randomBytes(16).toString('hex'),
      select: false,
      index: { unique: true, sparse: true },
    },
  },
  { timestamps: true },
)

export default mongoose.model('Order', orderSchema)
