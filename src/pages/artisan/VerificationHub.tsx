import { useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

interface TierRequirement {
  title: string
  description: string
}

interface TierCardConfig {
  tierLabel: string
  title: string
  badgeLabel: string
  badgeClass: string
  requirements: TierRequirement[]
  action: {
    label: string
    dark: boolean
    onClick: () => void
  }
}

export default function VerificationHub() {
  const navigate = useNavigate()

  const tiers: TierCardConfig[] = [
    {
      tierLabel: 'TIER 1',
      title: 'Identity & work',
      badgeLabel: 'Required to be listed',
      badgeClass: 'bg-[#e8f4d7] text-brand-dark',
      requirements: [
        { title: 'Government-issued ID', description: 'Upload a clear copy of your ID.' },
        { title: 'National Identification Number', description: 'Enter your NIN.' },
        { title: 'Proof of past work', description: 'Upload pictures and videos of completed jobs.' },
        { title: 'Workshop or operating base', description: 'Provide an operating address and supporting evidence.' },
      ],
      action: {
        label: 'Start Tier 1',
        dark: true,
        onClick: () => navigate('/artisan/tier1'),
      },
    },
    {
      tierLabel: 'TIER 2',
      title: 'Credentials',
      badgeLabel: 'Optional',
      badgeClass: 'bg-[#e9e5fc] text-brand-dark',
      requirements: [
        { title: 'Trade certificate', description: 'Upload a relevant certificate.' },
        { title: 'Guarantor', description: 'Provide your guarantor’s details.' },
      ],
      action: {
        label: 'Add credentials',
        dark: false,
        onClick: () => navigate('/artisan/tier2'),
      },
    },
    {
      tierLabel: 'TIER 3',
      title: 'Skills assessment',
      badgeLabel: 'Optional',
      badgeClass: 'bg-[#e9e5fc] text-brand-dark',
      requirements: [
        { title: 'In-app assessment', description: 'Complete a skills assessment in the app.' },
        { title: 'Oníṣẹ́ assessment', description: 'Take an assessment organised by Oníṣẹ́.' },
      ],
      action: {
        label: 'View assessments',
        dark: false,
        onClick: () => navigate('/artisan/tier3'),
      },
    },
  ]

  return (
    <ArtisanFlowLayout
      active="verification"
      steps={[
        { label: 'Contact', state: 'done' },
        { label: 'Verification', state: 'active' },
      ]}
      backTo="/artisan/verify"
      backLabel="Back to contact verification"
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">ARTISAN SETUP / LISTING &amp; CREDENTIALS</p>
        <h1 className="text-[32px] font-bold leading-tight tracking-[-1.4px] text-[#192a20] md:text-[43px]">
          Get verified and listed
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Complete Tier 1 to appear in search. Tiers 2 and 3 are optional and can be pursued at your own pace.
        </p>
      </div>

      <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-stretch">
        {tiers.map((tier) => (
          <div
            key={tier.tierLabel}
            className="flex w-full flex-1 flex-col justify-between gap-6 rounded-[14px] border border-[#dadfd4] bg-cream p-[21px] lg:min-h-[400px]"
          >
            <div className="flex w-full flex-col gap-3">
              <p className="text-[11px] font-bold tracking-[1.12px] text-brand">{tier.tierLabel}</p>
              <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">{tier.title}</p>
              <span className={`w-fit rounded-[6px] px-[9px] py-[5px] text-[11px] font-bold ${tier.badgeClass}`}>
                {tier.badgeLabel}
              </span>
              <div className="h-px w-full bg-[#dadfd4]" />
              {tier.requirements.map((req) => (
                <div key={req.title} className="flex w-full flex-col gap-[3px]">
                  <p className="text-[15px] font-bold leading-[21px] text-[#192a20]">{req.title}</p>
                  <p className="text-[13px] leading-[18px] text-brand-muted">{req.description}</p>
                </div>
              ))}
            </div>
            {tier.action.dark ? (
              <Button variant="dark" onClick={tier.action.onClick}>
                {tier.action.label}
                <span className="text-lime">→</span>
              </Button>
            ) : (
              <button
                type="button"
                onClick={tier.action.onClick}
                className="flex w-full items-center rounded-[8px] border border-[#dadfd4] bg-cream px-[15px] py-3 text-[15px] font-bold text-brand transition-colors hover:bg-brand-dark/5"
              >
                {tier.action.label}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8eee3] px-[14px] py-3">
        <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">Listing status: Not listed</p>
        <p className="text-[13px] leading-[18px] text-brand-muted">
          Your profile appears in search only after Tier 1 is approved. You can pursue Tier 2 or Tier 3 independently.
        </p>
      </div>
    </ArtisanFlowLayout>
  )
}
