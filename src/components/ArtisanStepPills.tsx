import { Link } from 'react-router-dom'

export interface StepPill {
  label: string
  state: 'done' | 'active' | 'upcoming'
}

interface ArtisanStepPillsProps {
  steps: StepPill[]
  backTo: string
  backLabel?: string
}

export default function ArtisanStepPills({ steps, backTo, backLabel = 'Back' }: ArtisanStepPillsProps) {
  return (
    <div className="flex w-full flex-wrap items-center gap-3 py-1.5">
      <Link
        to={backTo}
        className="shrink-0 rounded-[7px] border border-[#dadfd4] bg-cream px-2.5 py-1.5 text-[13px] font-bold text-brand"
      >
        ← {backLabel}
      </Link>
      <div className="flex flex-1 flex-wrap items-center justify-end gap-1.5">
        {steps.map((step) => (
          <span
            key={step.label}
            className={`whitespace-pre rounded-[7px] px-2.5 py-1.5 text-[12px] font-bold ${
              step.state === 'active'
                ? 'bg-brand text-white'
                : step.state === 'done'
                  ? 'text-brand'
                  : 'text-brand-muted'
            }`}
          >
            {step.state === 'done' ? `✓  ${step.label}` : step.label}
          </span>
        ))}
      </div>
    </div>
  )
}
