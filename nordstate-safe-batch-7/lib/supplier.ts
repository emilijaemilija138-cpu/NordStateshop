export type Supplier = {
  id: string
  name: string
  country: string | null
  email: string | null
  website: string | null
  phone?: string | null
  contact_person?: string | null
  product_categories?: string | null
  moq?: string | null
  private_label?: boolean | null
  shipping_terms?: string | null
  payment_terms?: string | null
  notes: string | null
  status: string
  created_at: string
}

export type SupplierContact = {
  id: string
  supplier_id: string
  name: string
  email: string | null
  phone: string | null
  position: string | null
  notes: string | null
  created_at: string
}

export type SupplierOffer = {
  id: string
  supplier_name: string
  contact: string | null
  country: string | null
  categories: string | null
  message: string | null
  status: string
  created_at: string
}
