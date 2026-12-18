import { useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function CheckedItem({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex w-full flex-col gap-[4px]">
      <p className="text-[15px] font-bold text-[#192a20]">{title}</p>
      <p className="text-[14px] text-brand-muted">{detail}</p>
    </div>
  )
}

export default function Tier1Approved() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout
      active="verification"
      steps={[
        { label: 'Contact', state: 'done' },
        { label: 'Verification', state: 'active' },
      ]}
      backTo="/artisan/verification"
      backLabel="Back to verification"
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">ARTISAN SETUP / LISTING APPROVED</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px]">
          Your profile is now listed
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Tier 1 is approved. Customers can find your profile in search.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-col gap-[13px] rounded-[10px] border border-[#dadfd4] bg-cream px-[18px] py-4 lg:flex-1">
          <h2 className="text-[23px] font-bold text-[#192a20]">Tier 1 approved</h2>
          <CheckedItem title="✓ Identity verified" detail="Government ID and NIN reviewed." />
          <CheckedItem title="✓ Past work reviewed" detail="Photos and videos accepted." />
          <CheckedItem title="✓ Work location verified" detail="Workshop · Yaba, Lagos." />
          <Button variant="dark" onClick={() => navigate('/artisan/verification')}>
            Back to verification
          </Button>
        </div>

        <div className="flex w-full flex-col gap-3 rounded-[10px] border border-[#dadfd4] bg-[#e8f4d7] px-[18px] py-4 lg:flex-1">
          <h2 className="text-[23px] font-bold text-[#192a20]">Optional upgrades</h2>
          <div className="flex w-full flex-col gap-[4px]">
            <p className="text-[15px] font-bold text-[#192a20]">Tier 2 · Credentials</p>
            <p className="text-[14px] text-brand-muted">Add a certificate and guarantor when you’re ready.</p>
          </div>
          <div className="flex w-full flex-col gap-[4px]">
            <p className="text-[15px] font-bold text-[#192a20]">Tier 3 · Skills</p>
            <p className="text-[14px] text-brand-muted">Take in-app and Oníṣẹ́ assessments at your own pace.</p>
          </div>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
