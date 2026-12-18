// How much cheaper a product is than its old price, in whole percent.
export const percentOff = ({ price, mrp }) =>
  mrp > price ? Math.round((1 - price / mrp) * 100) : 0
