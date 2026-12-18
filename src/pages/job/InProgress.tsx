import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function InProgress() {
  const navigate = useNavigate()
  const [problemReported, setProblemReported] = useState(false)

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
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / IN PROGRESS</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Payment received by Oníṣẹ́
        </h1>
        <p className="text-[16px] text-brand-muted">
          Your balance is held while Tunde carries out the kitchen tap repair.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">JOB STATUS</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">Work in progress</p>

          <div className="flex w-full flex-col items-start gap-[4px] rounded-[12px] border border-[#dadfd4] bg-[#e8f4d7] px-[19px] py-[18px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">₦8,000 held in escrow</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              The artisan hasn’t been paid from escrow. You’ll review the work once Tunde marks it complete.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px] lg:shrink-0">
          <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">NEXT: COMPLETION REVIEW</p>
          <p className="w-full text-[24px] font-bold leading-[32px] text-[#192a20]">What you can do now</p>

          <div className="flex w-full flex-col gap-[4px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">Keep in touch</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Use chat to ask Tunde about progress. If there’s a problem, you can report it from the job.
            </p>
          </div>

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/chat')}>
            <span>Open job chat</span>
          </Button>

          {problemReported ? (
            <p className="w-full rounded-[8px] border border-[#dadfd4] bg-[#e8eee3] px-[14px] py-[10px] text-[13px] text-brand">
              Reported. Oníṣẹ́ support has been notified and will follow up in chat.
            </p>
          ) : (
            <Button variant="outline" className="w-full justify-center" onClick={() => setProblemReported(true)}>
              Report a problem
            </Button>
          )}

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/review')}>
            <span>Open completion review example</span>
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
