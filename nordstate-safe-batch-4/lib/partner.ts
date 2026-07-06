export type PartnerClient = {
  id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  notes: string | null
  created_at: string
}

export type PartnerQuote = {
  id: string
  client_name: string | null
  client_contact: string | null
  project_name: string | null
  total_cost: number
  total_client_price: number
  profit: number
  margin_percent: number
  status: string
  created_at: string
}
