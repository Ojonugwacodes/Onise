import type { ReactNode } from 'react'
import NavBar from './NavBar'
import Footer from './Footer'
import FlowHeader from './FlowHeader'

interface FlowLayoutProps {
  activeStep: 1 | 2 | 3
  backTo: string
  backLabel?: string
  children: ReactNode
}

export default function FlowLayout({ activeStep, backTo, backLabel, children }: FlowLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fcfaf7]">
      <NavBar linkLabel="Find work as an Artisan" buttonLabel="Sign in to find Artisans" />
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-6 py-6 md:px-[100px]">
        <FlowHeader activeStep={activeStep} backTo={backTo} backLabel={backLabel} />
        <div className="mt-6">{children}</div>
      </main>
      <Footer />
    </div>
  )
}
