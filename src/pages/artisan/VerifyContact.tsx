import { useMemo, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

type Method = 'phone' | 'email'

interface VerifyContactLocationState {
  method?: Method
  contact?: string
}

const CODE_LENGTH = 6

export default function VerifyContact() {
  const location = useLocation()
  const navigate = useNavigate()
  const incomingState = (location.state as VerifyContactLocationState | null) ?? null

  const method: Method = incomingState?.method ?? 'phone'
  const contact = incomingState?.contact ?? ''

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const code = digits.join('')
  const canSubmit = code.length === CODE_LENGTH

  const copy = useMemo(() => {
    if (method === 'phone') {
      const lastFour = contact.replace(/\D/g, '').slice(-4)
      return {
        eyebrow: 'ARTISAN SETUP / STEP 2 · VERIFY CONTACT',
        heading: 'Check your phone',
        intro: 'Enter the one-time code sent by SMS after you submitted your account details.',
        sentTo: lastFour ? `We sent a one-time code by SMS to your number ending in ${lastFour}.` : 'We sent a one-time code by SMS to your phone number.',
      }
    }
    return {
      eyebrow: 'ARTISAN SETUP / STEP 2 · VERIFY CONTACT',
      heading: 'Check your email',
      intro: 'Enter the one-time code sent by email after you submitted your account details.',
      sentTo: contact ? `We sent a one-time code to ${contact}.` : 'We sent a one-time code to your email address.',
    }
  }, [method, contact])

  function updateDigit(index: number, value: string) {
    const cleaned = value.replace(/\D/g, '').slice(-1)
    setDigits((prev) => {
      const next = [...prev]
      next[index] = cleaned
      return next
    })
    if (cleaned && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH)
    if (!pasted) return
    event.preventDefault()
    setDigits((prev) => {
      const next = [...prev]
      for (let i = 0; i < CODE_LENGTH; i += 1) {
        next[i] = pasted[i] ?? ''
      }
      return next
    })
    const focusIndex = Math.min(pasted.length, CODE_LENGTH - 1)
    inputRefs.current[focusIndex]?.focus()
  }

  function handleResend() {
    setDigits(Array(CODE_LENGTH).fill(''))
    inputRefs.current[0]?.focus()
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSubmit) return
    navigate('/artisan/verification')
  }

  return (
    <ArtisanFlowLayout
      active="setup"
      backTo="/artisan/signup"
      backLabel="Back to account details"
      steps={[
        { label: 'Account details', state: 'done' },
        { label: '02  Verify contact', state: 'active' },
        { label: '03  Artisan verification', state: 'upcoming' },
      ]}
    >
      <div className="flex flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">{copy.eyebrow}</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          {copy.heading}
        </h1>
        <p className="text-[15px] text-brand-muted md:text-[16px] md:leading-[22px]">{copy.intro}</p>
      </div>

      <div className="flex w-full items-start justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-[16px] rounded-[14px] border border-[#dadfd4] bg-cream p-[24px] md:w-[620px]"
        >
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Enter your 6-digit code</p>
          <p className="text-[13px] leading-[18px] text-brand-muted">{copy.sentTo}</p>

          <div className="flex items-center gap-[8px]">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(event) => updateDigit(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={handlePaste}
                className="size-[52px] shrink-0 rounded-[14px] border border-[#dadfd4] bg-cream text-center text-[21px] font-bold text-[#192a20] outline-none focus:border-brand"
              />
            ))}
          </div>

          <Button type="submit" variant="dark" disabled={!canSubmit}>
            <span className="flex-1">Verify and continue</span>
            <span className="text-lime">→</span>
          </Button>

          <div className="flex items-center gap-[8px]">
            <p className="text-[14px] text-brand-muted">Didn’t receive a code?</p>
            <button
              type="button"
              onClick={handleResend}
              className="rounded-[6px] border border-[#dadfd4] px-[9px] py-[6px] text-[14px] font-bold text-brand"
            >
              Resend code
            </button>
          </div>

          <div className="flex w-full flex-col gap-[4px] rounded-[9px] bg-[#e8eee3] px-[14px] py-[12px]">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">Next: artisan verification</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              After you verify your contact, continue to artisan verification. Tier 1 approval is required before you can be listed.
            </p>
          </div>
        </form>
      </div>
    </ArtisanFlowLayout>
  )
}
