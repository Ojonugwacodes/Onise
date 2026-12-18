import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

interface InvoiceLine {
  label: string
  value: string
  emphasis?: boolean
}

const INVOICE_LINES: InvoiceLine[] = [
  { label: 'Labour · Fix a leaking tap', value: '₦8,500' },
  { label: 'Approved materials · Tap washer kit', value: '₦2,500' },
  { label: 'Job subtotal', value: '₦11,000' },
  { label: 'Consultation fee already paid', value: '−₦3,000' },
]

const ESCROW_STEPS = [
  { title: '01  Pay Oníṣẹ́', body: 'Send the remaining invoice amount to Oníṣẹ́.' },
  { title: '02  Oníṣẹ́ holds payment', body: 'Your ₦8,000 balance stays in escrow while the work is underway.' },
  {
    title: '03  Tunde is paid after completion',
    body: 'Once the job is complete and confirmed, Oníṣẹ́ releases the payout to his in-app wallet.',
  },
]

export default function Escrow() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/materials-confirm"
      backLabel="Back to materials"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'done' },
        { label: 'Materials', state: 'done' },
        { label: '05  Payment', state: 'active' },
        { label: '06  Job', state: 'upcoming' },
      ]}
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / ESCROW CHECKOUT</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Review invoice and pay
        </h1>
        <p className="text-[16px] text-brand-muted">
          Your consultation fee is credited because you accepted Tunde’s quote.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[18px] rounded-[14px] border border-[#dadfd4] bg-cream p-6">
          <div className="flex w-full items-center gap-[10px]">
            <p className="flex-1 text-[24px] font-bold leading-[33px] text-[#192a20]">Kitchen tap repair</p>
            <span className="shrink-0 rounded-[6px] bg-[#e8f4d7] px-[9px] py-[5px] text-[11px] font-bold text-brand">
              Quote accepted
            </span>
          </div>
          <p className="w-full text-[13px] text-brand-muted">Tunde Adeyemi · Yaba · Job ON-1042</p>
          <div className="h-px w-full bg-[#dadfd4]" />

          {INVOICE_LINES.map((line) => (
            <div key={line.label} className="flex w-full items-center gap-[10px] text-[14px]">
              <p className="flex-1 text-brand-muted">{line.label}</p>
              <p className="shrink-0 font-bold text-brand">{line.value}</p>
            </div>
          ))}

          <div className="h-px w-full bg-[#dadfd4]" />
          <div className="flex w-full items-center gap-[10px] font-bold">
            <p className="flex-1 text-[16px] text-[#192a20]">Amount due today</p>
            <p className="shrink-0 text-[19px] text-brand">₦8,000</p>
          </div>

          <div className="flex w-full flex-col gap-[4px] rounded-[9px] bg-[#e8f4d7] px-[14px] py-[12px]">
            <p className="w-full text-[14px] font-bold text-[#192a20]">Consultation credit applied</p>
            <p className="w-full text-[13px] text-brand-muted">
              You already paid ₦3,000 to Oníṣẹ́. That amount counts toward your job total.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6 lg:w-[420px] lg:shrink-0">
          <p className="w-full text-[11px] font-bold tracking-[1.12px] text-brand">ESCROW PAYMENT</p>
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Pay Oníṣẹ́, not the artisan</p>

          {ESCROW_STEPS.map((step) => (
            <div key={step.title} className="flex w-full flex-col gap-[3px]">
              <p className="w-full whitespace-pre-wrap text-[15px] font-bold leading-[21px] text-[#192a20]">{step.title}</p>
              <p className="w-full text-[13px] leading-[18px] text-brand-muted">{step.body}</p>
            </div>
          ))}

          <Button variant="dark" className="w-full" onClick={() => navigate('/job/in-progress')}>
            <span>Pay ₦8,000 into escrow</span>
            <span className="text-lime">→</span>
          </Button>

          <p className="w-full text-[13px] text-brand-muted">Example invoice for Job ON-1042.</p>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
