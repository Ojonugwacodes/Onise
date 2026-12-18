import type { ReactNode } from 'react'
import NavBar from './NavBar'
import Footer from './Footer'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
