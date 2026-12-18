import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

const OPTIONS = [
  { id: 'turn-off-supply', label: 'Turn off the water supply' },
  { id: 'remove-tap-running', label: 'Remove the tap while water is running' },
]

export default function Tier3InApp() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState('turn-off-supply')

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/tier3" backLabel="Back to assessments">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[12px] font-bold text-brand">ARTISAN SETUP / IN-APP ASSESSMENT</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192d23] md:text-[42px] md:leading-[1.15]">
          Plumbing skills check
        </h1>
        <p className="w-full text-[16px] leading-[1.25] text-brand-muted md:text-[17px]">
          Sample question for the in-app assessment.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">01 / Sample question</p>

          <div className="flex w-full flex-col gap-[4px] rounded-[9px] bg-[#fcfaf7] p-[13px]">
            <p className="w-full text-[15px] font-bold text-[#192d23]">Before replacing a worn washer, what should you do?</p>
            <p className="w-full text-[14px] text-brand-muted">Choose the safe first step.</p>
          </div>

          <div role="radiogroup" aria-label="Sample question answers" className="flex w-full flex-col gap-[16px]">
            {OPTIONS.map((option) => {
              const isSelected = option.id === selected
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(option.id)}
                  className={`flex w-full flex-col gap-[4px] rounded-[9px] p-[13px] text-left transition-colors ${
                    isSelected ? 'bg-[#e6f1d7]' : 'bg-[#fcfaf7] hover:bg-[#f2f0ea]'
                  }`}
                >
                  <span className="flex w-full items-center gap-[9px]">
                    <span
                      className={`flex size-[16px] shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected ? 'border-brand bg-brand' : 'border-[#a6b6a6] bg-transparent'
                      }`}
                    >
                      {isSelected && <span className="size-[6px] rounded-full bg-cream" />}
                    </span>
                    <span className="text-[15px] font-bold text-[#192d23]">{option.label}</span>
                  </span>
                  <span className="pl-[25px] text-[14px] text-brand-muted">
                    {isSelected ? 'Example selected answer.' : 'Not selected.'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[16px] rounded-[16px] border border-[#dadfd4] bg-cream p-[24px] lg:w-[440px]">
          <p className="w-full text-[23px] font-bold text-[#192d23]">Assessment progress</p>
          <p className="w-full text-[15px] leading-[1.25] text-brand-muted">
            This screen illustrates the assessment step. It does not represent a passing score or credential approval.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/tier3/onise-assessment')}>
            <span>Complete sample assessment</span>
            <span className="text-lime">→</span>
          </Button>
          <Link
            to="/artisan/tier3"
            className="flex w-full items-center justify-between gap-[12px] rounded-[9px] border border-[#dadfd4] bg-cream p-[13px] text-[15px] font-bold text-brand"
          >
            <span>Back to assessments</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
