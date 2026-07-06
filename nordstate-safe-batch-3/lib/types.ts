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
  ean?: string | null
  brand?: string | null
  min_order_qty?: number | null
  is_featured?: boolean | null
  is_sale?: boolean | null
}
