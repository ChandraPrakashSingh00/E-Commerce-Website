export async function request(path, options) {
  const res = await fetch(`/api${path}`, options).catch(() => null)
  const data = await res?.json().catch(() => null)

  if (!res?.ok || !data) {
    const error = new Error(
      data?.message ?? 'Could not reach the server. Please try again.',
    )
    error.status = res?.status
    throw error
  }
  return data
}

const post = (path, body) =>
  request(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

export const getProductsByIds = (ids) => request(`/products?ids=${ids.join()}`)

export const getCoupon = (code) =>
  request(`/coupons/${encodeURIComponent(code)}`)

export const createOrder = (order) => post('/orders', order)

export const createReview = (productId, review) =>
  post(`/products/${productId}/reviews`, review)
