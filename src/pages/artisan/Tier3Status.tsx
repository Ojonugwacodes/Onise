import { useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function ChecklistRow({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex w-full items-start gap-[10px] rounded-[9px] bg-[#e6f1d7] p-[13px]">
      <span className="mt-[2px] flex size-[18px] shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-cream">
        ✓
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
        <p className="w-full text-[15px] font-bold text-[#192d23]">{title}</p>
        <p className="w-full text-[14px] text-brand-muted">{description}</p>
      </div>
    </div>
  )
}

export default function Tier3Status() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/verification" backLabel="Back to verification">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 3 STATUS</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192d23] md:text-[42px] md:leading-[1.15]">
          Both assessments are complete
        </h1>
        <p className="w-full text-[16px] leading-[1.25] text-brand-muted md:text-[17px]">
          You completed the in-app assessment and the assessment organised by Oníṣẹ́.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Assessment checklist</p>
          <ChecklistRow title="In-app assessment" description="Completed." />
          <ChecklistRow title="Oníṣẹ́-organised assessment" description="Completed." />
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px] lg:w-[440px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Tier 3 requirements</p>
          <p className="w-full text-[15px] leading-[1.25] text-brand-muted">
            Assessment completion does not replace Tier 1 approval for listing.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/verification')}>
            <span>Back to verification</span>
            <span className="text-lime">→</span>
          </Button>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
