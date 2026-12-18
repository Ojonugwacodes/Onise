import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

type SourcingChoice = 'payAsYouGo' | 'negotiate'

function SourcingOption({
  title,
  description,
  selected,
  onSelect,
}: {
  title: string
  description: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full flex-col items-start gap-[3px] rounded-[14px] border border-[#dadfd4] p-[14px] text-left ${
        selected ? 'bg-[#e8f4d7]' : 'bg-cream'
      }`}
    >
      <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">
        {selected ? '●' : '○'}&nbsp;&nbsp;{title}
      </p>
      <p className="w-full text-[13px] leading-[18px] text-brand-muted">{description}</p>
    </button>
  )
}

export default function Materials() {
  const navigate = useNavigate()
  const [choice, setChoice] = useState<SourcingChoice>('payAsYouGo')

  const canApprove = choice === 'payAsYouGo'

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/quote"
      backLabel="Back to quote"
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
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / MATERIALS</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Choose how to buy materials
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Review item prices separately from labour and approve purchases as you go.
        </p>
      </div>

      <div className="flex w-full flex-col gap-[24px] lg:flex-row lg:items-start">
        <div className="flex w-full flex-1 flex-col items-start gap-[16px] rounded-[14px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="text-[11px] font-bold tracking-[1.12px] text-brand">KITCHEN TAP REPAIR</p>
          <h2 className="text-[23px] font-bold leading-[31px] text-[#192a20]">Materials for this job</h2>

          <div className="flex w-full flex-col items-start gap-[8px] rounded-[14px] border border-[#dadfd4] bg-[#e8eee3] p-[16px]">
            <div className="flex w-full items-center gap-[10px] text-[14px] leading-[19px]">
              <p className="flex-1 text-brand-muted">Tap washer kit × 1</p>
              <p className="shrink-0 font-bold text-brand">₦2,500</p>
            </div>
            <span className="rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
              No comparable guide price
            </span>
            <p className="w-full text-[13px] leading-[18px] text-brand-muted">
              Artisan's example quote, not a verified market price. Ask for a supplier quote or receipt.
            </p>
          </div>

          <SourcingOption
            title="Pay as you go"
            description="Review and approve each item before it's bought. Use the recommended market median when comparable item prices are available."
            selected={choice === 'payAsYouGo'}
            onSelect={() => setChoice('payAsYouGo')}
          />
          <SourcingOption
            title="Negotiate and let Tunde source"
            description="Agree on the final item price in chat and let Tunde buy it."
            selected={choice === 'negotiate'}
            onSelect={() => setChoice('negotiate')}
          />

          <div className="flex w-full flex-col gap-[4px]">
            <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Both options lead to the same invoice</p>
            <p className="text-[14px] leading-[19px] text-brand-muted">
              Once you approve the item or agree on a price in chat, continue to escrow checkout.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-[16px] rounded-[14px] border border-[#dadfd4] bg-cream p-[24px] lg:w-[414px] lg:shrink-0">
          <p className="text-[11px] font-bold tracking-[1.12px] text-brand">MARKET BENCHMARK</p>
          <h2 className="text-[23px] font-bold leading-[31px] text-[#192a20]">Compare before approving</h2>

          <div className="flex w-full items-center gap-[10px] text-[14px] leading-[19px]">
            <p className="flex-1 text-brand-muted">Recommended item median</p>
            <p className="shrink-0 font-bold text-brand">Unavailable</p>
          </div>
          <p className="w-full text-[13px] leading-[18px] text-brand-muted">
            BetaWork's Lagos guide lists labour ranges and generally excludes materials. It doesn't list a washer-kit
            price.
          </p>

          <div className="h-px w-full bg-[#dadfd4]" />

          <div className="flex w-full items-center gap-[10px] font-bold">
            <p className="flex-1 text-[16px] leading-[22px] text-[#192a20]">Proposed item total</p>
            <p className="shrink-0 text-[19px] leading-[26px] text-brand">₦2,500</p>
          </div>

          <Button
            variant="dark"
            disabled={!canApprove}
            onClick={() => canApprove && navigate('/job/escrow')}
          >
            <span>Approve ₦2,500 for this item</span>
            <span className="text-[#cbec95]">→</span>
          </Button>

          <Button
            variant={choice === 'negotiate' ? 'dark' : 'outline'}
            className="w-full border-[#dadfd4]"
            onClick={() => navigate('/job/materials-chat')}
          >
            <span className={choice === 'negotiate' ? 'flex-1' : ''}>Negotiate in chat</span>
            {choice === 'negotiate' && <span className="text-[#cbec95]">→</span>}
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
