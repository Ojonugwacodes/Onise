import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

type Outcome = 'pending' | 'changesRequested'

function StatusRow({ tone, title, detail }: { tone: 'warning' | 'neutral' | 'quiet'; title: string; detail: string }) {
  const bg = tone === 'warning' ? 'bg-[#f6edd7]' : tone === 'neutral' ? 'bg-[#f6f5f0]' : 'bg-[#fcfaf7]'
  return (
    <div className={`w-full rounded-[9px] ${bg} p-[13px]`}>
      <p className="text-[15px] font-bold text-[#192d23]">{title}</p>
      <p className="text-[14px] text-brand-muted">{detail}</p>
    </div>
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

export default function Tier1Status() {
  const navigate = useNavigate()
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
          onClick={() => setOutcome('changesRequested')}
          className={`rounded-full px-3 py-1.5 ${outcome === 'changesRequested' ? 'bg-brand text-cream' : 'text-brand-muted'}`}
        >
          Simulate: changes requested
        </button>
      </div>

      {outcome === 'pending' ? (
        <>
          <div className="flex w-full flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 1 STATUS</p>
            <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d23] md:text-[42px]">
              Your Tier 1 submission is under review
            </h1>
            <p className="text-[17px] text-brand-muted">Oníṣẹ́ will review your ID, NIN, past work and work location.</p>
          </div>

          <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[776px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Listing status</h2>
              <StatusRow tone="warning" title="Under review" detail="Your profile is not listed yet." />
              <StatusRow
                tone="warning"
                title="Work location under review"
                detail="Workshop · Yaba, Lagos. The location hasn't been verified yet."
              />
              <StatusRow
                tone="quiet"
                title="What happens next"
                detail="If Tier 1 is approved, your profile can appear in customer search. If proof is missing, return to your submission."
              />
            </div>

            <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[440px]">
              <h2 className="text-[23px] font-bold text-[#192d23]">Example next states</h2>
              <p className="text-[15px] text-brand-muted">
                Submitting evidence does not list your profile. Wait for a Tier 1 decision.
              </p>
              <Button variant="dark" onClick={() => navigate('/artisan/tier1/approved')}>
                <span>View approved example</span>
                <span>→</span>
              </Button>
              <LightAction to="/artisan/tier1">Return to Tier 1 evidence</LightAction>
              <LightAction to="/artisan/verification">Back to verification</LightAction>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="flex w-full flex-col gap-[6px]">
            <p className="text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 1 STATUS</p>
            <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d24] md:text-[42px]">
              Update your Tier 1 evidence
            </h1>
            <p className="text-[17px] text-brand-muted">Your profile is not listed yet. Review what needs attention and resubmit.</p>
          </div>

          <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
            <div className="flex w-full flex-col gap-[14px] rounded-[15px] border border-[#d9dfd5] bg-cream p-6 lg:max-w-[776px]">
              <h2 className="text-[23px] font-bold text-[#192d24]">Evidence to update</h2>
              <div className="w-full rounded-[9px] bg-[#f3ebd3] p-[14px]">
                <p className="text-[15px] font-bold text-[#192d24]">Work location photo</p>
                <p className="text-[14px] leading-[19px] text-[#465b50]">
                  Example reviewer note: upload a clearer photo of your workshop or operating base.
                </p>
              </div>
              <div className="w-full rounded-[9px] bg-[#f6f5f0] p-[14px]">
                <p className="text-[15px] font-bold text-[#192d24]">Other submitted evidence</p>
                <p className="text-[14px] leading-[19px] text-[#465b50]">
                  Review your existing ID, NIN and work samples before resubmitting.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col gap-[14px] rounded-[15px] border border-[#d9dfd5] bg-cream p-6 lg:max-w-[440px]">
              <h2 className="text-[23px] font-bold text-[#192d24]">Continue your submission</h2>
              <p className="text-[14px] leading-[19px] text-[#465b50]">
                Update the requested evidence, then review the complete submission before sending it back to Oníṣẹ́.
              </p>
              <Link
                to="/artisan/tier1/location"
                className="flex w-full items-center justify-between rounded-[8px] bg-[#1e3d2f] p-[13px] text-[14px] font-bold text-white hover:brightness-110"
              >
                <span>Edit work location</span>
                <span className="text-[17px]">→</span>
              </Link>
              <Link
                to="/artisan/tier1"
                className="flex w-full items-center justify-between rounded-[8px] border border-[#d9dfd5] bg-cream p-[13px] text-[14px] font-bold text-[#1e3d2f] hover:bg-brand-dark/5"
              >
                <span>Review Tier 1 evidence</span>
                <span className="text-[17px]">→</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </ArtisanFlowLayout>
  )
}
