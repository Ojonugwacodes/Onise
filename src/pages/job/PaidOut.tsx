import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function PaidOut() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/jobs"
      backLabel="Back to my jobs"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'done' },
        { label: 'Materials', state: 'done' },
        { label: 'Payment', state: 'done' },
        { label: '06  Job', state: 'active' },
      ]}
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / COMPLETED</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Payment released to Tunde
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          You confirmed the repair was complete. Oníṣẹ́ released the held payment to Tunde’s wallet.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">PAYMENT CONFIRMED</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">Kitchen tap repair</p>

          <div className="flex w-full flex-col items-start gap-1 rounded-[12px] border border-[#dadfd4] bg-[#e8f4d7] px-[19px] py-[18px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">₦8,000 released</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              The consultation credit was already applied to the final invoice.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px] lg:shrink-0">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">AFTER THE JOB</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">Share your experience</p>

          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">Leave a review</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Rate the repair and tell other customers what went well or what could be better.
            </p>
          </div>

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/write-review')}>
            <span>Write a review</span>
          </Button>
          <Button variant="outline" className="w-full justify-center" onClick={() => navigate('/jobs')}>
            Back to my jobs
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
