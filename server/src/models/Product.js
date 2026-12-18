import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 }, // whole rupees
    mrp: { type: Number, min: 0 }, // old price, shown crossed out when higher
    stock: { type: Number, default: 0, min: 0 }, // pieces left to sell
    image: { type: String, required: true }, // small photo for lists
    images: [String], // large photos for the product page
  },
  { timestamps: true },
)

export default mongoose.model('Product', productSchema)
