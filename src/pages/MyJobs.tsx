import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../components/AccountFlowLayout'
import Button from '../components/Button'

export default function MyJobs() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout active="jobs" steps={[]} backTo="/" backLabel="Home">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">CUSTOMER ACCOUNT / MY JOBS</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          My jobs
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Return here to see what needs attention and what’s already finished.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[10px] border border-[#dadfd4] bg-cream px-[18px] py-4">
          <p className="w-full text-[12px] font-bold leading-[17px] text-brand">JOB ON-1042 · ACTION NEEDED</p>
          <p className="w-full text-[25px] font-bold leading-[34px] text-[#192a20]">Kitchen tap repair</p>
          <p className="w-full text-[15px] leading-[21px] text-brand-muted">Tunde Adeyemi · Yaba</p>

          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">Ready for your review</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Tunde marked the work complete. Check it before releasing payment.
            </p>
          </div>

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/review')}>
            <span>Review completed job</span>
          </Button>
          <Button variant="outline" className="w-full justify-center" onClick={() => navigate('/job/chat')}>
            Open job chat
          </Button>
        </div>

        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[10px] border border-[#dadfd4] bg-cream px-[18px] py-4">
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Recent activity</p>

          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">Refund requests</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Open the job to check a refund request once submitted.
            </p>
          </div>

          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">Past reviews</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Find feedback you’ve already shared for completed jobs.
            </p>
          </div>

          <Button variant="outline" className="w-full justify-center" onClick={() => navigate('/reviews')}>
            View my past reviews
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
