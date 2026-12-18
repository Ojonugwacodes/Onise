import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function QuoteDeclined() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/quote"
      backLabel="Back to repair quote"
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
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / QUOTE DECLINED</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          No repair booked
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          You declined the repair quote. There&rsquo;s nothing more to pay for this job.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col gap-[14px] rounded-xl border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">CONSULTATION COMPLETE</p>
          <h2 className="text-[24px] font-bold leading-8 text-[#192a20]">Diagnosis fee retained</h2>

          <div className="w-full rounded-xl border border-[#dadfd4] bg-[#e9e5fc] px-[19px] py-[18px]">
            <div className="flex w-full flex-col gap-1">
              <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Paid to Oníṣẹ́ &middot; &#8358;3,000</p>
              <p className="text-[14px] leading-[19px] text-brand-muted">
                The payment covers the consultation. It isn&rsquo;t applied to an invoice because you didn&rsquo;t hire
                Tunde.
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[14px] rounded-xl border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px] lg:shrink-0">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">END OF THIS REQUEST</p>
          <h2 className="text-[24px] font-bold leading-8 text-[#192a20]">What happens next</h2>

          <div className="flex w-full flex-col gap-1">
            <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">No escrow payment</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              No repair invoice or payout was created for this request.
            </p>
          </div>

          <Button variant="dark" className="text-left" onClick={() => navigate('/jobs')}>
            Back to my jobs
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
