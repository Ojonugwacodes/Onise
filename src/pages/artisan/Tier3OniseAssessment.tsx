import { useNavigate, Link } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function ChecklistRow({
  title,
  description,
  tone,
  checked,
}: {
  title: string
  description: string
  tone: 'done' | 'pending'
  checked: boolean
}) {
  return (
    <div className={`flex w-full items-start gap-[10px] rounded-[9px] p-[13px] ${tone === 'done' ? 'bg-[#e6f1d7]' : 'bg-[#f6edd7]'}`}>
      <span
        className={`mt-[2px] flex size-[18px] shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
          checked ? 'bg-brand text-cream' : 'border-2 border-[#c7b98a] bg-transparent'
        }`}
      >
        {checked && '✓'}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
        <p className="w-full text-[15px] font-bold text-[#192d23]">{title}</p>
        <p className="w-full text-[14px] text-brand-muted">{description}</p>
      </div>
    </div>
  )
}

export default function Tier3OniseAssessment() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/tier3" backLabel="Back to assessments">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[12px] font-bold text-brand">ARTISAN SETUP / ONÍṢẸ́ ASSESSMENT</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192d23] md:text-[42px] md:leading-[1.15]">
          Take your Oníṣẹ́ assessment
        </h1>
        <p className="w-full text-[16px] leading-[1.25] text-brand-muted md:text-[17px]">
          Your in-app assessment is complete. The organised assessment is the remaining requirement.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Assessment checklist</p>
          <ChecklistRow title="In-app assessment" description="Completed." tone="done" checked />
          <ChecklistRow
            title="Oníṣẹ́ assessment"
            description="To be taken with Oníṣẹ́. Details to be confirmed."
            tone="pending"
            checked={false}
          />
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px] lg:w-[440px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">After the assessment</p>
          <p className="w-full text-[15px] leading-[1.25] text-brand-muted">
            See how the checklist looks once the Oníṣẹ́ assessment is complete.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/tier3/status')}>
            <span>View completion example</span>
            <span className="text-lime">→</span>
          </Button>
          <Link
            to="/artisan/tier3"
            className="flex w-full items-center justify-between gap-[12px] rounded-[9px] border border-[#dadfd4] bg-cream p-[13px] text-[15px] font-bold text-brand"
          >
            <span>Back to assessments</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
