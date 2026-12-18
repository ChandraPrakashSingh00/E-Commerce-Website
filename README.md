# UrbanCart

UrbanCart is an online shopping website. Customers can look through products,
search and filter them, add them to a cart and place an order. Every order is
saved in a MongoDB database, and the customer pays in cash on delivery.

It is a full-stack project: the website is made with React, the server with
Node.js and Express, and the data is kept in MongoDB.

![UrbanCart home page](docs/screenshots/home.jpg)

## Features

This project was built for Task 1: E-commerce Shopping Website.

| Requirement | In UrbanCart |
| --- | --- |
| Display products with images and prices | 25 products in 5 categories: Fashion, Kitchen, Accessories, Home and Sports |
| Search and filter products | Search by name or category, filter by category and price, sort by price |
| Add to cart | On every product card and product page |
| Update product quantity | − and + buttons, up to 10 of each product |
| Calculate total price | Updates at once in the cart, and is checked again by the server |
| Save orders in database | Stored in MongoDB with the delivery details, products and total |

Added on top of the task:

- **Stock:** shows "Only 3 left" or "Out of stock", and goes down with every order
- **Wishlist:** save products with the heart button
- **Coupons and discounts:** the code `SAVE10` gives 10% off, and products on
  offer show their old price
- **Reviews:** star ratings and comments on each product page
- **Order pages:** a list of past orders, and each order's status from Placed to
  Delivered
- **Responsive design:** works on phones, tablets and computers

## Screenshots

| Products | Product page |
| --- | --- |
| ![Fashion products with filters](docs/screenshots/products.jpg) | ![Product page with price and reviews](docs/screenshots/product.jpg) |
| **Cart with a coupon** | **Order placed** |
| ![Cart with the SAVE10 coupon applied](docs/screenshots/cart.jpg) | ![Order confirmation](docs/screenshots/order.jpg) |

## Built with

| Part | Technology |
| --- | --- |
| Website | React 19, React Router 7, Tailwind CSS 4, Vite 8 |
| Server | Node.js, Express 5 |
| Database | MongoDB with Mongoose 9 |

## How to run it

You need:

- [Node.js](https://nodejs.org) 24 or newer
- [MongoDB Community Server](https://www.mongodb.com/try/download/community),
  running on your computer
- An internet connection, because the product photos are loaded from the web

**1. Get the code**

```bash
git clone https://github.com/ChandraPrakashSingh00/E-Commerce-Website.git
cd E-Commerce-Website
```

**2. Start the server**

```bash
cd server
npm install
cp .env.example .env
npm run seed
npm run dev
```

In the Windows Command Prompt, use `copy` in place of `cp`. `npm run seed` adds
the sample products and the `SAVE10` coupon, so it is needed only the first time.

**3. Start the website**

Open a second terminal in the project folder:

```bash
cd client
npm install
npm run dev
```

Now open <http://localhost:5173>.

### Settings

These are in `server/.env`:

| Name | Meaning |
| --- | --- |
| `PORT` | Port of the server. If you change it, change it in `client/vite.config.js` too |
| `MONGODB_URI` | Address and name of the database |
| `CLIENT_URL` | Address of the website, which is allowed to call the server |

## Folders

```text
client/               the website (React)
  public/banners/     banner photos
  src/pages/          Home, Product, Cart, Checkout, Wishlist, Orders, OrderDetail
  src/components/     parts used on the pages, such as ProductCard and Banner
  src/cart/           cart, total and coupon
  src/wishlist/       saved products
server/               the API (Express)
  src/models/         Product, Order, Review, Coupon
  src/routes/         products, orders, coupons
  src/seed.js         sample products and coupon
docs/screenshots/     pictures used in this file
```

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/products` | List products. Options: `search`, `category`, `minPrice`, `maxPrice`, `sort`, `ids` |
| GET | `/api/products/categories` | List categories with their lowest price |
| GET | `/api/products/:id` | One product with its reviews |
| POST | `/api/products/:id/reviews` | Add a review |
| GET | `/api/coupons` | Coupons that work now |
| GET | `/api/coupons/:code` | Check one coupon |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders?tokens=` | Orders with these secret tokens |
| GET | `/api/health` | Check that the server and database are working |

## How orders are kept correct

- **Prices:** the server works out the total from the prices in the database. If
  it does not match the total in the cart, the order is not placed and the
  customer sees the new price.
- **Stock:** if two people order the last piece at the same moment, only one
  order goes through.
- **Privacy:** every order has its own secret token. Only the browser that placed
  the order has it, so nobody can open someone else's order by guessing its ID.

## Limits

- There is no login. The cart, wishlist and list of orders are kept in the
  browser, so they do not appear on another device.
- There is no admin page. Products, stock, coupons and order status are changed
  in the database, for example with MongoDB Compass.
- Payment is by cash on delivery only.

## Credits

Product photos are from [DummyJSON](https://dummyjson.com) and banner photos are
from [Unsplash](https://unsplash.com).
