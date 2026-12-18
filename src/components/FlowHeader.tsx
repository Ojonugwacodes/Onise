import { Link } from 'react-router-dom'

const STEPS = [
  { n: '01', label: 'Location' },
  { n: '02', label: 'Your job' },
  { n: '03', label: 'Matches' },
] as const

interface FlowHeaderProps {
  activeStep: 1 | 2 | 3
  backTo: string
  backLabel?: string
}

export default function FlowHeader({ activeStep, backTo, backLabel = 'Home' }: FlowHeaderProps) {
  return (
    <div className="flex w-full flex-col items-start gap-2">
      <Link to={backTo} className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-brand">
        <span aria-hidden>←</span>
        {backLabel}
      </Link>
      <div className="flex w-full items-start gap-2.5">
        {STEPS.map((step, i) => {
          const isActive = i + 1 === activeStep
          return (
            <div key={step.n} className="flex flex-1 flex-col gap-1.5">
              <div className={`h-[3px] w-full rounded-sm ${isActive ? 'bg-brand' : 'bg-[#dadfd4]'}`} />
              <p className={`text-[12px] ${isActive ? 'font-bold text-brand' : 'font-semibold text-brand-muted'}`}>
                {step.n}&nbsp;&nbsp;{step.label}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
