import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function ConsultationPaid() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout active="jobs" steps={[]} backTo="/job/chat" backLabel="Back to chat">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / CONSULTATION PAID</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Your consultation is paid
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          You paid Oníṣẹ́ for a diagnosis, not for the repair.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6">
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Kitchen tap diagnosis</p>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8f4d7] px-[14px] py-3">
            <p className="text-[15px] font-bold leading-[21px] text-[#192a20]">₦3,000 paid to Oníṣẹ́</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">This fee covers the consultation and diagnosis.</p>
          </div>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e9e5fc] px-[14px] py-3">
            <p className="text-[15px] font-bold leading-[21px] text-[#192a20]">Diagnosis shared</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              Tunde found a worn washer at the base of the kitchen tap.
            </p>
          </div>

          <div className="flex w-full flex-col gap-1 rounded-[9px] border border-[#dadfd4] px-[14px] py-3">
            <p className="text-[15px] font-bold leading-[21px] text-[#192a20]">Repair quote ready</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              Labour is ₦8,500. The washer kit is priced separately.
            </p>
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6 lg:w-[440px]">
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Decide after the diagnosis</p>
          <p className="text-[15px] leading-[21px] text-brand-muted">
            Review the repair quote before choosing whether to hire Tunde. The fee is credited only if you hire him.
          </p>

          <Button variant="dark" onClick={() => navigate('/job/quote')}>
            <span>Review repair quote</span>
            <span className="text-lime">→</span>
          </Button>

          <button
            type="button"
            onClick={() => navigate('/job/chat')}
            className="flex w-full items-center justify-between rounded-lg border border-[#dadfd4] bg-cream px-[15px] py-3 text-[15px] font-bold text-brand"
          >
            <span>Open job chat</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
