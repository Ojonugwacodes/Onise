import { useNavigate, Link } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function AssessmentRow({ title, description, highlighted }: { title: string; description: string; highlighted: boolean }) {
  return (
    <div className={`flex w-full flex-col gap-[4px] rounded-[9px] p-[13px] ${highlighted ? 'bg-[#eae4fa]' : 'bg-[#fcfaf7]'}`}>
      <p className="w-full text-[15px] font-bold text-[#192d23]">{title}</p>
      <p className="w-full text-[14px] text-brand-muted">{description}</p>
    </div>
  )
}

export default function Tier3Hub() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/verification" backLabel="Back to verification">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 3 · OPTIONAL</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192d23] md:text-[42px] md:leading-[1.15]">
          Complete your skills assessments
        </h1>
        <p className="w-full text-[16px] leading-[1.25] text-brand-muted md:text-[17px]">
          You can start Tier 3 without completing Tier 2.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Required assessments</p>
          <AssessmentRow title="01  In-app assessment" description="Complete the skills assessment in the app." highlighted />
          <AssessmentRow title="02  Oníṣẹ́ assessment" description="Take the assessment organised by Oníṣẹ́." highlighted={false} />
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px] lg:w-[440px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Your next step</p>
          <p className="w-full text-[15px] leading-[1.25] text-brand-muted">
            Both assessments are required for Tier 3. Tier 1 is still the only mandatory tier for listing.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/tier3/in-app')}>
            <span>Open in-app assessment</span>
            <span className="text-lime">→</span>
          </Button>
          <Link
            to="/artisan/verification"
            className="flex w-full items-center justify-between gap-[12px] rounded-[9px] border border-[#dadfd4] bg-cream p-[13px] text-[15px] font-bold text-brand"
          >
            <span>Back to verification</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
