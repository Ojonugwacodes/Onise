import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'
import portraitTunde from '../../assets/job/consultation/portrait-tunde.png'

export default function Consultation() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/chat"
      backLabel="Back to chat"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: '02  Consultation', state: 'active' },
        { label: '03  Quote', state: 'upcoming' },
        { label: '04  Materials', state: 'upcoming' },
        { label: '05  Payment', state: 'upcoming' },
        { label: '06  Job', state: 'upcoming' },
      ]}
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / CONSULTATION</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Book a consultation
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Pay Oníṣẹ́ for an assessment before you commit to the repair.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6">
          <div className="flex w-full items-center gap-[9px]">
            <img src={portraitTunde} alt="" className="size-12 shrink-0 rounded-[10px] object-cover" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Tunde Adeyemi</p>
              <p className="text-[13px] leading-[18px] text-brand-muted">Plumbing · Yaba</p>
            </div>
          </div>

          <div className="h-px w-full bg-[#dadfd4]" />

          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Kitchen tap diagnosis</p>
          <p className="text-[13px] leading-[18px] text-brand-muted">My kitchen tap is leaking at the base.</p>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8f4d7] px-[14px] py-3">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">If you hire Tunde</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              The fee you paid is deducted from your final invoice. You won’t pay it twice.
            </p>
          </div>

          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e9e5fc] px-[14px] py-3">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">If you don’t hire Tunde</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              The fee remains a consultation or diagnosis charge.
            </p>
          </div>

          <p className="text-[13px] leading-[18px] text-brand-muted">Agree on the visit details with Tunde in chat.</p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6 lg:w-[440px]">
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Pay the consultation fee</p>

          <span className="inline-flex w-fit items-center rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
            Example amount
          </span>

          <div className="flex w-full items-center gap-[10px]">
            <p className="flex-1 text-[16px] font-bold leading-[22px] text-[#192a20]">Consultation fee</p>
            <p className="shrink-0 text-[19px] font-bold leading-[26px] text-brand">₦3,000</p>
          </div>

          <div className="h-px w-full bg-[#dadfd4]" />

          <div className="flex w-full flex-col gap-[3px]">
            <p className="text-[15px] font-bold leading-[21px] text-[#192a20]">Paid to Oníṣẹ́</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              This payment covers the assessment, not labour or materials.
            </p>
          </div>

          <Button variant="dark" onClick={() => navigate('/job/consultation-paid')}>
            <span>Pay ₦3,000 to Oníṣẹ́</span>
            <span className="text-lime">→</span>
          </Button>

          <div className="flex w-full flex-col gap-1">
            <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Next: review the repair quote</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              Paying the consultation fee doesn’t accept the repair quote. After the diagnosis, you can accept or decline.
            </p>
          </div>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
