import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function Quote() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/consultation-paid"
      backLabel="Back to consultation"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'active' },
        { label: 'Materials', state: 'upcoming' },
        { label: 'Payment', state: 'upcoming' },
        { label: 'Job', state: 'upcoming' },
      ]}
    >
      <div className="flex w-full flex-col gap-1.5">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / QUOTE</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Decide whether to hire Tunde
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          The consultation is paid. You can accept the repair quote or stop here.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col gap-[14px] rounded-xl border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">TUNDE ADEYEMI &middot; PLUMBING</p>
          <h2 className="text-[24px] font-bold leading-8 text-[#192a20]">Kitchen tap repair</h2>

          <div className="flex w-full flex-col gap-1">
            <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Labour &middot; &#8358;8,500</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">Fix the leak at the base of the kitchen tap.</p>
          </div>

          <div className="flex w-full flex-col gap-1">
            <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Materials priced separately</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              Confirm the tap washer kit and how it will be sourced on the next screen.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[14px] rounded-xl border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px] lg:shrink-0">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">YOUR DECISION</p>
          <h2 className="text-[24px] font-bold leading-8 text-[#192a20]">Accept or decline</h2>

          <div className="w-full rounded-xl border border-[#dadfd4] bg-[#e8f4d7] px-[19px] py-[18px]">
            <div className="flex w-full flex-col gap-1">
              <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">If you accept</p>
              <p className="text-[14px] leading-[19px] text-brand-muted">
                Your &#8358;3,000 consultation fee is credited to the final invoice.
              </p>
            </div>
          </div>

          <div className="w-full rounded-xl border border-[#dadfd4] bg-[#e9e5fc] px-[19px] py-[18px]">
            <div className="flex w-full flex-col gap-1">
              <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">If you decline</p>
              <p className="text-[14px] leading-[19px] text-brand-muted">
                You pay only for the completed consultation or diagnosis.
              </p>
            </div>
          </div>

          <Button variant="dark" className="text-left" onClick={() => navigate('/job/materials')}>
            Accept quote and choose materials
          </Button>

          <button
            type="button"
            onClick={() => navigate('/job/quote-declined')}
            className="w-full rounded-lg border border-[#dadfd4] bg-cream px-3.5 py-2.5 text-left text-[14px] font-bold text-brand"
          >
            Decline repair quote
          </button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
