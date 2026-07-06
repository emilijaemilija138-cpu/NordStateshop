export type Order = {
  id: string
  customer_name: string | null
  customer_email: string | null
  customer_phone: string | null
  total: number
  payment_method: string | null
  payment_status?: string | null
  invoice_number?: string | null
  company_name?: string | null
  company_code?: string | null
  vat_code?: string | null
  billing_address?: string | null
  delivery_address?: string | null
  notes?: string | null
  status: string
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string | null
  product_name: string | null
  sku: string | null
  quantity: number
  unit_price: number
  line_total: number
  created_at: string
}
