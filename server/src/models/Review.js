import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },
    name: {
      type: String,
      trim: true,
      required: [true, 'Your name is required'],
      maxlength: [60, 'Name is too long'],
    },
    rating: {
      type: Number,
      required: [true, 'Choose a star rating'],
      validate: {
        validator: (value) => [1, 2, 3, 4, 5].includes(value),
        message: 'Rating must be from 1 to 5 stars',
      },
    },
    comment: {
      type: String,
      trim: true,
      required: [true, 'Write a few words about the product'],
      maxlength: [1000, 'Review is too long'],
    },
  },
  { timestamps: true },
)

export default mongoose.model('Review', reviewSchema)
