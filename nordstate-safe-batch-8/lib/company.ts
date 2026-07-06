export const company = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'MB NordState',
  email: process.env.NEXT_PUBLIC_SITE_EMAIL || 'info@nordstate.lt',
  iban: process.env.NEXT_PUBLIC_PAYSERA_IBAN || 'Įrašyk Paysera IBAN',
  bank: 'Paysera',
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || 'Kaunas, Lietuva',
  code: process.env.NEXT_PUBLIC_COMPANY_CODE || '',
  vat: process.env.NEXT_PUBLIC_COMPANY_VAT || ''
}
