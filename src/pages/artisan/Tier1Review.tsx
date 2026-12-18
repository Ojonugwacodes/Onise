import { Link, useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function EvidenceRow({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="w-full rounded-[9px] bg-[#e6f1d7] p-[13px]">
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

export default function Tier1Review() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/tier1" backLabel="Back to identity and work">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 1</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d23] md:text-[42px]">
          Review your Tier 1 submission
        </h1>
        <p className="text-[17px] text-brand-muted">Check your identity, past work and work location before submitting.</p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[776px]">
          <h2 className="text-[23px] font-bold text-[#192d23]">Tier 1 evidence</h2>
          <EvidenceRow title="Government-issued ID" detail="id-front.jpg · Attached" />
          <EvidenceRow title="National Identification Number" detail="•••• ••• 4821 · Entered" />
          <EvidenceRow title="Past work" detail="tap-repair.jpg and completed-repair.mp4 · Attached" />
          <Link to="/artisan/tier1/location" className="w-full rounded-[9px] bg-[#e6f1d7] p-[13px] text-left hover:brightness-95">
            <p className="text-[15px] font-bold text-[#192d23]">Work location · Yaba, Lagos</p>
            <p className="text-[14px] text-brand-muted">12 Example Street · workshop-front.jpg · Edit location →</p>
          </Link>
        </div>

        <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[440px]">
          <h2 className="text-[23px] font-bold text-[#192d23]">Listing status: Not listed</h2>
          <p className="text-[15px] text-brand-muted">
            Oníṣẹ́ must approve your identity, work and operating location before listing.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/tier1/status')}>
            <span>Submit Tier 1 for review</span>
            <span>→</span>
          </Button>
          <LightAction to="/artisan/tier1">Edit evidence</LightAction>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
