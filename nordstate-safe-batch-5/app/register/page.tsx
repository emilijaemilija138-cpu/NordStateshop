import RegisterForm from '@/components/RegisterForm'

export default function RegisterPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">Registracija</div>
          <h2>Sukurti NordState paskyrą</h2>
          <p className="muted">Klientas galės matyti savo užsakymus, B2B užklausas ir mėgstamus produktus.</p>
        </div>
        <RegisterForm />
      </div>
    </section>
  )
}
