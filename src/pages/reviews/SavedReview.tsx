import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function SavedReview() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout active="jobs" backTo="/reviews" backLabel="Back to my past reviews">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">CUSTOMER ACCOUNT / SAVED REVIEW</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Kitchen tap repair
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Your saved rating and comments, alongside the original job details.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-[1_1_0] flex-col items-start gap-4 rounded-[16px] border border-[#dadfd4] bg-cream p-6">
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Your review</p>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e6f1d7] p-[13px]">
            <p className="w-full text-[15px] font-bold leading-[20px] text-[#192a20]">★ 5 / 5</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              “Tunde explained what needed replacing and checked the tap for leaks before leaving.”
            </p>
          </div>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#fcfaf7] p-[13px]">
            <p className="w-full text-[15px] font-bold leading-[20px] text-[#192a20]">Written 12 Dec 2026</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">Tunde Adeyemi · Yaba</p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-4 rounded-[16px] border border-[#dadfd4] bg-cream p-6 lg:w-[420px] lg:shrink-0">
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Original job</p>
          <p className="w-full text-[15px] leading-[20px] text-brand-muted">Kitchen tap repair · Job ON-1042</p>

          <Button variant="dark" onClick={() => navigate('/reviews')}>
            <span>Back to my past reviews</span>
            <span className="text-lime">→</span>
          </Button>

          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="flex w-full items-center justify-between rounded-[10px] border border-[#dadfd4] bg-cream px-4 py-[15px] text-left text-[15px] font-bold text-brand"
          >
            <span>View my jobs</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
