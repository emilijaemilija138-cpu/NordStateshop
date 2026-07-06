import SupplierApplyForm from '@/components/suppliers/SupplierApplyForm'

export default function SupplierApplyPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">Tiekėjams</div>
          <h2>Pasiūlykite produktus NordState platformai.</h2>
          <p className="muted">Gamintojai ir distributoriai gali pateikti informaciją apie produktus, kainas, MOQ ir private label galimybes.</p>
        </div>
        <SupplierApplyForm />
      </div>
    </section>
  )
}
