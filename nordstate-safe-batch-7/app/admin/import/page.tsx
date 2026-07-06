import SupplierOffers from '@/components/admin/SupplierOffers'

export default function ImportPage() {
  return (
    <>
      <div className="eyebrow">Importas</div>
      <h2>Tiekėjų pasiūlymai ir importo pasiruošimas</h2>
      <div className="notice">
        CSV/XML importą dėsime kitame etape. Čia jau renkame tiekėjų pasiūlymus ir paruošiame duomenis importui.
      </div>
      <SupplierOffers />
    </>
  )
}
