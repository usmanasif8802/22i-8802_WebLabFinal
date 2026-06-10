const BASE_URL = 'https://dummyjson.com'

export async function fetchProducts(limit = 7) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch products')
  const data = await res.json()
  return data.products
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Failed to search products')
  const data = await res.json()
  return data.products
}

export async function addProduct(product) {
  const res = await fetch(`${BASE_URL}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  if (!res.ok) throw new Error('Failed to add product')
  return res.json()
}

export async function updateProduct(id, product) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  })
  if (!res.ok) throw new Error('Failed to update product')
  return res.json()
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Failed to delete product')
  return res.json()
}
