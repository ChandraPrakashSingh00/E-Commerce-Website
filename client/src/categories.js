// How each category is presented, in the order of the banner slides. Photos are
// in public/banners: one for wide screens and a "-mobile" one. They come from
// Unsplash (free licence). `product` is shown on the small card in the banner.
export const CATEGORIES = [
  {
    name: 'Fashion',
    headline: 'Fresh looks for every day',
    range: 'Shirts, dresses and sneakers',
    photo: 'fashion',
    position: 'object-center',
    product: 'Blue Gingham Shirt',
  },
  {
    name: 'Kitchen',
    headline: 'Dinner starts here',
    range: 'Cookware and appliances',
    photo: 'kitchen',
    position: 'object-[50%_75%]',
    product: 'Solo Microwave Oven',
  },
  {
    name: 'Accessories',
    headline: 'Made for sunny days',
    range: 'Sunglasses, watches and bags',
    photo: 'accessories',
    position: 'object-[50%_60%]',
    product: 'Aviator Sunglasses',
  },
  {
    name: 'Home',
    headline: 'Rooms you want to stay in',
    range: 'Lamps, plants and furniture',
    photo: 'home',
    position: 'object-[50%_75%]',
    product: 'Plant with Metal Stand',
  },
  {
    name: 'Sports',
    headline: 'Get out and play',
    range: 'Cricket, football, tennis and more',
    photo: 'sports',
    position: 'object-[50%_85%]',
    product: 'Leather Cricket Ball',
  },
]

export const findCategory = (name) =>
  CATEGORIES.find((category) => category.name === name)

export const categoryPath = (name) =>
  `/?${new URLSearchParams({ category: name })}`
