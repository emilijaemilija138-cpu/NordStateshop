import Link from 'next/link'

export default function Header() {
  return (
    <>
      <div className="top">
        <div className="container">NordState Supply · B2B statybinių medžiagų platforma</div>
      </div>
      <header className="nav">
        <div className="container navin">
          <Link href="/" className="brand">NORDSTATE</Link>
          <nav className="links">
            <Link href="/products">Katalogas</Link>
            <Link href="/partner">Partneriams</Link>
            <Link href="/request">B2B užklausa</Link>
            <Link href="/admin">Admin</Link>
          </nav>
          <Link className="btn primary" href="/request">Gauti pasiūlymą</Link>
        </div>
      </header>
    </>
  )
}
