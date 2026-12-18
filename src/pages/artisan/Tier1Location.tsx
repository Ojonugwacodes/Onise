import { useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex w-full flex-col gap-[4px]">
      <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">{label}</p>
      <p className="w-full text-[14px] leading-[19px] text-brand-muted">{value}</p>
    </div>
  )
}

export default function Tier1Location() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout
      active="verification"
      steps={[
        { label: 'Contact', state: 'done' },
        { label: '02  Verification', state: 'active' },
      ]}
      backTo="/artisan/tier1"
      backLabel="Back to Tier 1 evidence"
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">ARTISAN SETUP / TIER 1 LOCATION</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Add your work location
        </h1>
        <p className="w-full text-[16px] leading-[22px] text-brand-muted">
          Provide the address of your workshop or the base you work from.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">SAMPLE LOCATION DETAILS</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">Workshop or operating base</p>

          <DetailRow label="Location type" value="Workshop · If you don’t have a workshop, use your operating base." />
          <DetailRow label="Street address and neighbourhood" value="12 Example Street · Yaba, Lagos (sample address)" />
          <DetailRow label="Supporting evidence" value="workshop-front.jpg · Example photo attached for review." />

          <Button variant="dark" onClick={() => navigate('/artisan/tier1/review')}>
            <span>Use sample location and review submission</span>
          </Button>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px]">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">LOCATION CHECK</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">Not yet verified</p>

          <div className="flex w-full flex-col gap-[4px] rounded-[12px] border border-[#dadfd4] bg-[#e8f4d7] px-[19px] py-[18px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">Oníṣẹ́ reviews the location</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              The address and supporting evidence are submitted with your other Tier 1 details.
            </p>
          </div>

          <div className="flex w-full flex-col gap-[4px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">No dedicated workshop?</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Provide the base you operate from, not a customer’s job address.
            </p>
          </div>

          <Button variant="dark" onClick={() => navigate('/artisan/tier1')}>
            <span>Back to Tier 1 evidence</span>
          </Button>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
