export type Product = {
  id: string
  sku: string | null
  name: string
  category: string | null
  description: string | null
  price: number
  b2b_price: number | null
  stock: number | null
  image_url: string | null
  is_active: boolean
  created_at: string
}
