// Adds the sample products and the SAVE10 coupon. Safe to run again: products are
// matched by name and updated, so nothing is duplicated, orders are never
// touched, and stock that is already being counted is left as it is.
import './config/env.js'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import Coupon from './models/Coupon.js'
import Product from './models/Product.js'

const photo = (path, file) =>
  `https://cdn.dummyjson.com/product-images/${path}/${file}.webp`

// Each row: name, category, price, photo folder, description, then the stock,
// the old price (mrp) if there is a discount, and the number of photos if not 1
const products = [
  ['Green Check Shirt', 'Fashion', 1299, 'mens-shirts/men-check-shirt', 'Full-sleeve check shirt with a button-down collar.', { stock: 18, mrp: 1799, photos: 4 }],
  ['Hibiscus Print Shirt', 'Fashion', 999, 'mens-shirts/man-short-sleeve-shirt', 'Short-sleeve shirt in a blue floral print.', { stock: 25, photos: 4 }],
  ['Blue Gingham Shirt', 'Fashion', 1199, 'mens-shirts/blue-%26-black-check-shirt', 'Full-sleeve shirt in small blue and black checks.', { stock: 14, photos: 4 }],
  ['Button-Front Midi Dress', 'Fashion', 1899, 'tops/gray-dress', 'Sleeveless midi dress with buttons down the front.', { stock: 3, mrp: 2499, photos: 4 }],
  ['Red Sole Sneakers', 'Fashion', 2999, 'mens-shoes/sports-sneakers-off-white-red', 'Off-white lace-up sneakers with a red sole.', { stock: 12, mrp: 3999, photos: 4 }],

  ['Moonphase Leather Watch', 'Accessories', 7499, 'mens-watches/brown-leather-belt-watch', 'Round dial watch with a brown leather strap.', { stock: 10, mrp: 9999, photos: 3 }],
  ['Tortoiseshell Sunglasses', 'Accessories', 1499, 'sunglasses/black-sun-glasses', 'Half-rim sunglasses with dark green lenses.', { stock: 20, photos: 3 }],
  ['Aviator Sunglasses', 'Accessories', 1799, 'sunglasses/classic-sun-glasses', 'Gold-tone metal frame with gradient blue lenses.', { stock: 16, mrp: 2199, photos: 3 }],
  ['White Mini Backpack', 'Accessories', 2499, 'womens-bags/white-faux-leather-backpack', 'Faux leather backpack with a drawstring flap.', { stock: 15, mrp: 3499, photos: 3 }],
  ['Black Structured Handbag', 'Accessories', 3299, 'womens-bags/women-handbag-black', 'Top-handle handbag with a front buckle.', { stock: 4, photos: 3 }],

  ['Carbon Steel Wok', 'Kitchen', 1599, 'kitchen-accessories/carbon-steel-wok', 'Deep wok with two wooden handles.', { stock: 22 }],
  ['Wooden Chopping Board', 'Kitchen', 599, 'kitchen-accessories/chopping-board', 'Solid wood board with a rounded edge.', { stock: 40 }],
  ['Hand Blender', 'Kitchen', 1899, 'kitchen-accessories/hand-blender', 'Stick blender for soups, shakes and chutneys.', { stock: 17, mrp: 2399 }],
  ['4-Tier Steel Tiffin', 'Kitchen', 899, 'kitchen-accessories/lunch-box', 'Stainless steel lunch box with four stacked tins.', { stock: 30 }],
  ['Solo Microwave Oven', 'Kitchen', 6499, 'kitchen-accessories/microwave-oven', 'Countertop microwave with two simple dials.', { stock: 2, mrp: 7999, photos: 4 }],

  ['Palm Tree Table Lamp', 'Home', 2799, 'home-decoration/table-lamp', 'Carved palm base with a warm fabric shade.', { stock: 11, mrp: 3499 }],
  ['Potted Green Plant', 'Home', 749, 'home-decoration/plant-pot', 'Leafy plant in a round charcoal pot.', { stock: 35, photos: 4 }],
  ['Family Tree Photo Frame', 'Home', 1999, 'home-decoration/family-tree-photo-frame', 'Wall-mounted tree that holds ten photos.', { stock: 0 }],
  ['Plant with Metal Stand', 'Home', 1699, 'home-decoration/house-showpiece-plant', 'Tall potted plant on a slim metal stand.', { stock: 13, photos: 3 }],
  ['Cherry Wood Bedside Table', 'Home', 8999, 'furniture/bedside-table-african-cherry', 'Bedside table with one drawer and two shelves.', { stock: 5, mrp: 11999, photos: 3 }],

  ['Cricket Bat', 'Sports', 3499, 'sports-accessories/cricket-bat', 'Full-size wooden bat with a rubber grip.', { stock: 15, mrp: 4299 }],
  ['Leather Cricket Ball', 'Sports', 499, 'sports-accessories/cricket-ball', 'Red leather ball with a stitched seam.', { stock: 50 }],
  ['Football', 'Sports', 899, 'sports-accessories/football', 'Classic black and white panel football.', { stock: 30 }],
  ['Basketball', 'Sports', 1399, 'sports-accessories/basketball', 'Full-size basketball with a textured grip.', { stock: 19, mrp: 1699 }],
  ['Tennis Racket', 'Sports', 2299, 'sports-accessories/tennis-racket', 'Light red racket with a cushioned handle.', { stock: 12 }],
].map(([name, category, price, path, description, { stock, mrp, photos = 1 }]) => ({
  name,
  category,
  price,
  ...(mrp && { mrp }),
  stock,
  image: photo(path, 'thumbnail'),
  images: Array.from({ length: photos }, (_, i) => photo(path, i + 1)),
  description,
}))

try {
  await connectDB()
  await Product.init() // wait for the unique index on name
  const result = await Product.bulkWrite(
    products.map(({ name, stock, ...fields }) => ({
      updateOne: {
        filter: { name },
        update: { $set: fields, $setOnInsert: { stock } },
        upsert: true,
      },
    })),
  )
  // Products added before stock was counted.
  await Product.bulkWrite(
    products.map(({ name, stock }) => ({
      updateOne: {
        filter: { name, stock: { $exists: false } },
        update: { $set: { stock } },
      },
    })),
  )
  await Coupon.updateOne(
    { code: 'SAVE10' },
    { $setOnInsert: { percent: 10 } },
    { upsert: true },
  )
  console.log(
    `Products ready: ${result.upsertedCount} added, ${result.matchedCount} already there`,
  )
} catch (err) {
  console.error(`Seeding failed: ${err.message}`)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
