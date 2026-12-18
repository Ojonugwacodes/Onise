import { useMemo, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

type Method = 'phone' | 'email'

interface AccountDetailsLocationState {
  method?: Method
}

function Checkbox({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[4px] border border-[#001d2126] bg-brand text-white"
    >
      {checked && (
        <svg viewBox="0 0 12 12" className="size-[13px]" fill="none">
          <path d="M2 6.2 4.8 9 10 3" stroke="#fffdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}

export default function AccountDetails() {
  const location = useLocation()
  const navigate = useNavigate()
  const incomingState = (location.state as AccountDetailsLocationState | null) ?? null

  const [method, setMethod] = useState<Method>(incomingState?.method ?? 'phone')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agree, setAgree] = useState(false)

  const contactValue = method === 'phone' ? phone : email
  const canSubmit = contactValue.trim().length > 0 && password.trim().length > 0 && agree

  const copy = useMemo(() => {
    if (method === 'phone') {
      return {
        nextHeading: 'Verify your phone number',
        nextBody: "After you submit, we'll text a 6-digit code to the phone number you entered.",
      }
    }
    return {
      nextHeading: 'Verify your email address',
      nextBody: "After you submit, we'll send a 6-digit code to the email address you entered.",
    }
  }, [method])

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSubmit) return
    navigate('/artisan/verify', { state: { method, contact: contactValue } })
  }

  return (
    <ArtisanFlowLayout
      active="setup"
      backTo="/artisan"
      backLabel="Back to artisan entry"
      steps={[
        { label: '01  Account details', state: 'active' },
        { label: '02  Verify contact', state: 'upcoming' },
        { label: '03  Artisan verification', state: 'upcoming' },
      ]}
    >
      <div className="flex flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">ARTISAN SETUP / STEP 1 · ACCOUNT DETAILS</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Create your artisan account
        </h1>
        <p className="text-[15px] text-brand-muted md:text-[16px] md:leading-[22px]">
          Choose one contact method, create a password, and accept the Terms and Conditions to get a verification code.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex w-full flex-col items-start gap-[24px] md:flex-row">
        <div className="flex w-full flex-1 flex-col gap-[16px] rounded-[14px] border border-[#dadfd4] bg-cream p-[24px]">
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Your account details</p>
          <p className="text-[13px] leading-[18px] text-brand-muted">
            Use either a phone number or an email address. You don’t need to enter both.
          </p>

          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={() => setMethod('phone')}
              className={`rounded-[6px] px-[9px] py-[5px] text-[11px] font-bold text-[#203f30] ${
                method === 'phone' ? 'bg-[#e8f4d7]' : 'bg-[#e9e5fc]'
              }`}
            >
              {method === 'phone' ? '●' : '○'} Phone number
            </button>
            <button
              type="button"
              onClick={() => setMethod('email')}
              className={`rounded-[6px] px-[9px] py-[5px] text-[11px] font-bold text-[#203f30] ${
                method === 'email' ? 'bg-[#e8f4d7]' : 'bg-[#e9e5fc]'
              }`}
            >
              {method === 'email' ? '●' : '○'} Email address
            </button>
          </div>

          {method === 'phone' ? (
            <label className="flex w-full flex-col gap-[5px]">
              <span className="text-[13px] font-bold leading-[18px] text-[#192a20]">Phone number</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+234 801 234 5678"
                className="w-full rounded-[8px] border border-[#dadfd4] bg-cream px-[13px] py-[11px] text-[14px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
              />
            </label>
          ) : (
            <label className="flex w-full flex-col gap-[5px]">
              <span className="text-[13px] font-bold leading-[18px] text-[#192a20]">Email address</span>
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="artisan@example.com"
                className="w-full rounded-[8px] border border-[#dadfd4] bg-cream px-[13px] py-[11px] text-[14px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
              />
            </label>
          )}

          <label className="flex w-full flex-col gap-[5px]">
            <span className="text-[13px] font-bold leading-[18px] text-[#192a20]">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              className="w-full rounded-[8px] border border-[#dadfd4] bg-cream px-[13px] py-[11px] text-[14px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
            />
          </label>

          <div className="flex w-full items-start gap-[9px]">
            <Checkbox checked={agree} onChange={setAgree} />
            <p className="text-[14px] leading-[19px] text-[#192a20]">
              I agree to the <span className="font-bold underline decoration-from-font">Terms and Conditions</span>.
            </p>
          </div>

          <Button type="submit" variant="dark" disabled={!canSubmit}>
            <span className="flex-1">Send verification code</span>
            <span className="text-lime">→</span>
          </Button>

          <p className="text-[13px] leading-[18px] text-brand-muted">
            Your contact details, password, and agreement are required before a code is sent.
          </p>
        </div>

        <div className="flex w-full flex-col gap-[16px] rounded-[14px] border border-[#dadfd4] bg-cream p-[24px] md:w-[460px] md:shrink-0">
          <p className="text-[11px] font-bold leading-[15px] text-brand">NEXT STEP</p>
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">{copy.nextHeading}</p>
          <p className="text-[14px] leading-[19px] text-brand-muted">{copy.nextBody}</p>
          <div className="flex w-full flex-col gap-[4px] rounded-[8px] bg-[#e8eee3] px-[14px] py-[12px]">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">Then: artisan verification</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              Verify your contact first, then complete Tier 1 to get listed.
            </p>
          </div>
        </div>
      </form>
    </ArtisanFlowLayout>
  )
}
