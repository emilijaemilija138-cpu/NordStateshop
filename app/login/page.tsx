import LoginForm from '@/components/LoginForm'

export default function LoginPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">Login</div>
          <h2>Admin prisijungimas</h2>
          <p className="muted">Sukurk vartotoją Supabase Authentication skiltyje.</p>
        </div>
        <LoginForm />
      </div>
    </section>
  )
}
