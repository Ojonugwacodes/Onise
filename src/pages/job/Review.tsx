import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'
import portraitTunde from '../../assets/job/review/portrait-tunde.png'

export default function Review() {
  const navigate = useNavigate()
  const [problemReported, setProblemReported] = useState(false)

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/in-progress"
      backLabel="Back to job status"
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
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / COMPLETION REVIEW</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Review the completed job
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Check the repair before confirming completion and releasing payment.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[17px] rounded-[14px] border border-[#dadfd4] bg-cream p-6">
          <div className="flex w-full items-center gap-2.5">
            <p className="flex-1 text-[24px] font-bold leading-[33px] text-[#192a20]">Kitchen tap repair</p>
            <span className="shrink-0 rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
              Awaiting your confirmation
            </span>
          </div>

          <div className="flex w-full items-center gap-[9px]">
            <img src={portraitTunde} alt="" className="size-[42px] shrink-0 rounded-[10px] object-cover" />
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">Tunde Adeyemi</p>
              <p className="w-full text-[13px] leading-[18px] text-brand-muted">Plumbing · Yaba</p>
            </div>
          </div>

          <div className="h-px w-full bg-[#dadfd4]" />

          <div className="flex w-full flex-col gap-[3px]">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">✓ Consultation paid</p>
            <p className="w-full text-[13px] leading-[18px] text-brand-muted">₦3,000 credited to the final invoice.</p>
          </div>
          <div className="flex w-full flex-col gap-[3px]">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">✓ Invoice balance paid</p>
            <p className="w-full text-[13px] leading-[18px] text-brand-muted">₦8,000 held by Oníṣẹ́.</p>
          </div>
          <div className="flex w-full flex-col gap-[3px]">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">✓ Tunde marked the job complete</p>
            <p className="w-full text-[13px] leading-[18px] text-brand-muted">Check that the kitchen tap no longer leaks.</p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6 lg:w-[420px] lg:shrink-0">
          <p className="w-full text-[11px] font-bold tracking-[1.12px] text-brand">ESCROW STATUS</p>
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Held by Oníṣẹ́</p>

          <div className="flex w-full items-center gap-2.5">
            <p className="flex-1 text-[16px] font-bold leading-[22px] text-[#192a20]">Escrow balance</p>
            <p className="shrink-0 whitespace-nowrap text-[19px] font-bold leading-[26px] text-brand">₦8,000</p>
          </div>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8f4d7] px-[14px] py-3">
            <p className="w-full text-[14px] font-bold leading-[19px] text-[#192a20]">Happy with the repair?</p>
            <p className="w-full text-[13px] leading-[18px] text-brand-muted">
              Confirm completion to release the escrow payout to Tunde’s wallet.
            </p>
          </div>

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/paid-out')}>
            <span>Confirm and release payment</span>
            <span className="text-lime">→</span>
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

          <p className="w-full text-[13px] leading-[18px] text-brand-muted">
            If the work is poor or missing, you can request a refund with evidence.
          </p>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
