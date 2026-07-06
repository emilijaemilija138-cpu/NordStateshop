import Link from 'next/link'
import AdminGate from './AdminGate'

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <AdminGate>
      <div className="admin">
        <aside className="side">
          <h3 style={{ color: '#fff' }}>Admin</h3>
          <Link href="/admin">Apžvalga</Link>
          <Link href="/admin/launch">Launch</Link>
          <Link href="/admin/products">Produktai</Link>
          <Link href="/admin/categories">Kategorijos</Link>
          <Link href="/admin/orders">Užsakymai</Link>
          <Link href="/admin/payments">Mokėjimai</Link>
          <Link href="/admin/requests">B2B užklausos</Link>
          <Link href="/admin/suppliers">Tiekėjai</Link>
          <Link href="/admin/import">Importas</Link>
          <Link href="/admin/partners">Partneriai</Link>
          <Link href="/admin/ai">AI</Link>
          <Link href="/admin/email">Email</Link>
        </aside>
        <main className="main">{children}</main>
      </div>
    </AdminGate>
  )
}
