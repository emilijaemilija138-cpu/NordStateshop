import './globals.css'
import Header from '@/components/Header'

export const metadata = {
  title: 'NordState Supply',
  description: 'B2B statybinių medžiagų platforma'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt">
      <body>
        <Header />
        {children}
        <footer><div className="container">© NordState Supply · info@nordstate.lt</div></footer>
      </body>
    </html>
  )
}
