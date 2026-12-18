import type { ReactNode } from 'react'
import AccountNavBar from './AccountNavBar'
import ArtisanStepPills, { type StepPill } from './ArtisanStepPills'
import Footer from './Footer'

interface AccountFlowLayoutProps {
  active: 'messages' | 'jobs' | 'reviews'
  steps?: StepPill[]
  backTo: string
  backLabel?: string
  children: ReactNode
}

export default function AccountFlowLayout({ active, steps = [], backTo, backLabel, children }: AccountFlowLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fcfaf7]">
      <AccountNavBar active={active} />
      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col gap-[15px] px-6 pb-6 pt-1.5 md:px-[100px]">
        <ArtisanStepPills steps={steps} backTo={backTo} backLabel={backLabel} />
        {children}
      </main>
      <Footer />
    </div>
  )
}
