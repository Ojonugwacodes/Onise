import { useState } from 'react'
import { Link } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'

type Outcome = 'pending' | 'approved'

function StatusRow({ highlight, title, detail }: { highlight?: boolean; title: string; detail: string }) {
  return (
    <div className={`w-full rounded-[9px] p-[13px] ${highlight ? 'bg-[#e6f1d7]' : 'bg-[#fcfaf7]'}`}>
      <p className="text-[15px] font-bold text-[#192d23]">{title}</p>
      <p className="text-[14px] text-brand-muted">{detail}</p>
    </div>
  )
}

function DarkAction({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-xl bg-brand px-4 py-[15px] text-[15px] font-bold text-cream hover:brightness-110"
    >
      <span>{children}</span>
      <span>→</span>
    </Link>
  )
}

function LightAction({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-xl border-2 border-[#001d2126] bg-cream px-4 py-[15px] text-[15px] font-bold text-ink hover:bg-brand-dark/5"
    >
      <span>{children}</span>
      <span>→</span>
    </Link>
  )
}

export default function Tier2Status() {
  const [outcome, setOutcome] = useState<Outcome>('pending')

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/verification" backLabel="Back to verification">
      <div className="flex w-full flex-wrap items-center gap-1.5 self-start rounded-full border border-[#dadfd4] bg-cream p-1 text-[12px] font-bold">
        <button
          type="button"
          onClick={() => setOutcome('pending')}
          className={`rounded-full px-3 py-1.5 ${outcome === 'pending' ? 'bg-brand text-cream' : 'text-brand-muted'}`}
        >
          Simulate: under review
        </button>
        <button
          type="button"
          onClick={() => setOutcome('approved')}
          className={`rounded-full px-3 py-1.5 ${outcome === 'approved' ? 'bg-brand text-cream' : 'text-brand-muted'}`}
        >
          Simulate: approved
        </button>
      </div>

      {outcome === 'pending' ? (
        <>
          <div className="flex w-full flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 2 STATUS</p>
            <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d23] md:text-[42px]">
              Credentials submitted for review
            </h1>
            <p className="text-[17px] text-brand-muted">Oníṣẹ́ received your trade certificate and guarantor details.</p>
          </div>

          <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[776px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Submission status</h2>
              <StatusRow highlight title="Submitted for review" detail="This is not a Tier 2 approval." />
              <StatusRow title="Trade certificate and guarantor" detail="Both requirements are included." />
            </div>

            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[440px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Optional credentials</h2>
              <p className="text-[15px] text-brand-muted">
                Tier 1 still determines whether your profile can be listed. You do not need Tier 2 to start Tier 3.
              </p>
              <DarkAction to="/artisan/verification">Back to verification</DarkAction>
              <LightAction to="/artisan/tier3">View Tier 3 assessments</LightAction>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex w-full flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 2 STATUS</p>
            <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d23] md:text-[42px]">
              Your Tier 2 credentials are approved
            </h1>
            <p className="text-[17px] text-brand-muted">
              Example outcome after Oníṣẹ́ reviews your certificate and guarantor details.
            </p>
          </div>

          <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[776px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Credentials decision</h2>
              <StatusRow highlight title="Approved" detail="Your Tier 2 submission has been reviewed." />
              <StatusRow title="Listing requirement" detail="Tier 1 approval still determines whether customers can find your profile." />
            </div>

            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[440px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Optional skills assessment</h2>
              <p className="text-[15px] text-brand-muted">You can start Tier 3 independently of Tier 2.</p>
              <DarkAction to="/artisan/verification">Back to verification</DarkAction>
              <LightAction to="/artisan/tier3">View Tier 3 assessments</LightAction>
            </div>
          </div>
        </>
      )}
    </ArtisanFlowLayout>
  )
}
