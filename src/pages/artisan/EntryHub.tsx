import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/Button'
import Footer from '../../components/Footer'
import bolt from '../../assets/artisan/entry-hub/bolt.svg'

interface ListingStep {
  number: string
  title: string
  description: string
  highlighted?: boolean
}

const LISTING_STEPS: ListingStep[] = [
  {
    number: '01',
    title: 'Create an artisan account',
    description: 'Use a phone number or email address.',
  },
  {
    number: '02',
    title: 'Verify your contact',
    description: 'Enter the code sent to your chosen contact method.',
  },
  {
    number: '03',
    title: 'Complete Tier 1',
    description: 'Submit your ID, NIN, proof of work and operating location.',
    highlighted: true,
  },
]

export default function EntryHub() {
  const navigate = useNavigate()

  function handleSignup(method: 'phone' | 'email') {
    navigate('/artisan/signup', { state: { method } })
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fcfaf7]">
      <header className="flex h-[92px] w-full items-center px-6 md:px-[100px]">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-[11px] bg-brand">
            <img src={bolt} alt="" className="size-5" />
          </span>
          <span className="font-semibold text-[18px] tracking-[-0.92px] text-brand-dark" style={{ fontVariationSettings: '"opsz" 14' }}>
            Oníṣẹ́
          </span>
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-start gap-[18px] px-6 pb-6 pt-1.5 md:px-[100px]">
        <Link
          to="/"
          className="rounded-[6px] border border-[#d9dfd5] bg-[#fcfaf7] px-[9px] py-[7px] text-[13px] font-bold text-brand-dark"
        >
          ← Back to home
        </Link>

        <div className="flex w-full flex-col gap-[5px]">
          <p className="text-[12px] font-bold text-brand-dark">ONÍṢẸ́ / ARTISAN SETUP</p>
          <h1 className="text-[32px] font-bold leading-tight tracking-[-1px] text-[#192d24] md:text-[42px]">
            Find local work as an artisan
          </h1>
          <p className="text-[17px] text-brand-muted">
            Create your account, verify your contact and submit your work for review.
          </p>
        </div>

        <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-start">
          <section className="flex w-full flex-col gap-[14px] rounded-[15px] border border-[#d9dfd5] bg-[#fcfaf7] p-6 lg:max-w-[776px]">
            <h2 className="text-[23px] font-bold text-[#192d24]">How to get listed</h2>
            {LISTING_STEPS.map((step) => (
              <div
                key={step.number}
                className={`flex w-full flex-col gap-1 rounded-[9px] p-[14px] ${
                  step.highlighted ? 'bg-[#e7efd9]' : 'bg-[#f6f5f0]'
                }`}
              >
                <p className="text-[15px] font-bold text-[#192d24]">
                  {step.number}&nbsp;&nbsp;{step.title}
                </p>
                <p className="text-[14px] text-brand-muted">{step.description}</p>
              </div>
            ))}
          </section>

          <section className="flex w-full flex-col gap-[14px] rounded-[15px] border border-[#d9dfd5] bg-[#fcfaf7] p-6 lg:max-w-[440px]">
            <h2 className="text-[23px] font-bold text-[#192d24]">Get started</h2>
            <p className="text-[14px] text-brand-muted">Choose how you want to receive your verification code.</p>
            <Button variant="dark" onClick={() => handleSignup('phone')}>
              Sign up with phone
              <span>→</span>
            </Button>
            <button
              type="button"
              onClick={() => handleSignup('email')}
              className="flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-xl border border-[#d9dfd5] bg-[#fcfaf7] px-4 py-[15px] text-[15px] font-bold text-[#1e3d2f] transition-colors hover:bg-brand-dark/5"
            >
              Sign up with email
              <span>→</span>
            </button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
