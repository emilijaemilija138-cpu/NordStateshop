import Link from 'next/link'
import AccountGate from './AccountGate'

export default function AccountShell({ children }: { children: React.ReactNode }) {
  return (
    <AccountGate>
      <div className="admin">
        <aside className="side">
          <h3 style={{ color: '#fff' }}>Mano paskyra</h3>
          <Link href="/account">Profilis</Link>
          <Link href="/account/orders">Užsakymai</Link>
          <Link href="/account/requests">B2B užklausos</Link>
          <Link href="/account/favorites">Mėgstami</Link>
          <Link href="/products">Katalogas</Link>
        </aside>
        <main className="main">{children}</main>
      </div>
    </AccountGate>
  )
}
