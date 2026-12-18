import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

export default function MaterialsConfirm() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/materials"
      backLabel="Back to materials options"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'done' },
        { label: '04  Materials', state: 'active' },
        { label: '05  Payment', state: 'upcoming' },
        { label: '06  Job', state: 'upcoming' },
      ]}
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / ARTISAN SOURCING</p>
        <h1 className="text-[30px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Confirm the price agreed in chat
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Tunde sources the materials at the amount you agree together.
        </p>
      </div>

      <div className="flex w-full flex-col gap-[24px] lg:flex-row lg:items-start">
        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px]">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">AGREED IN CHAT</p>
          <h2 className="text-[22px] font-bold leading-[32px] text-[#192a20] md:text-[24px]">Tap washer kit × 1</h2>

          <div className="flex w-full flex-col items-start gap-[4px] rounded-[12px] border border-[#dadfd4] bg-[#e8eee3] px-[19px] py-[18px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">
              Tunde's agreed item price · ₦2,500
            </p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              Example negotiated price. It is not a verified market median.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-[14px] rounded-[12px] border border-[#dadfd4] bg-cream px-[19px] py-[18px] lg:w-[418px] lg:shrink-0">
          <p className="text-[11px] font-bold tracking-[1.1px] text-brand">NEXT: ESCROW CHECKOUT</p>
          <h2 className="text-[22px] font-bold leading-[32px] text-[#192a20] md:text-[24px]">
            Add materials to the invoice
          </h2>

          <div className="flex w-full flex-col items-start gap-[4px]">
            <p className="w-full text-[16px] font-bold leading-[22px] text-[#192a20]">Same invoice, different sourcing</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              The ₦2,500 item is listed separately from ₦8,500 labour. Your consultation fee is still credited.
            </p>
          </div>

          <Button variant="dark" onClick={() => navigate('/job/escrow')}>
            <span>Approve materials and review invoice</span>
          </Button>

          <Button variant="outline" className="w-full border-[#dadfd4]" onClick={() => navigate('/job/materials-chat')}>
            <span className="flex-1 text-left">Return to chat</span>
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
