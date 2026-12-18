import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FlowLayout from '../components/FlowLayout'
import portraitTunde from '../assets/compare-matches/portrait-tunde.png'
import portraitChidi from '../assets/compare-matches/portrait-chidi.png'
import portraitAmina from '../assets/compare-matches/portrait-amina.png'
import workPhotoTapRepair from '../assets/compare-matches/work-photo-tap-repair.png'
import workPhotoPipeRepair from '../assets/compare-matches/work-photo-pipe-repair.png'
import workPhotoTapReplacement from '../assets/compare-matches/work-photo-tap-replacement.png'
import checkboxUncheckedIcon from '../assets/compare-matches/checkbox-unchecked.svg'

type ArtisanId = 'tunde' | 'chidi' | 'amina'
type AuthModal = 'none' | 'signin' | 'signup'
type AuthStatus = 'none' | 'signedIn' | 'accountCreated'

interface MatchEvidenceItem {
  label: string
  value: string
}

interface WorkPhoto {
  src: string
  caption: string
}

interface Artisan {
  id: ArtisanId
  name: string
  tier: 'Expert tier' | 'Skilled tier'
  tierBadgeClass: string
  specialties: string
  rating: number
  reviews: number
  inYaba: boolean
  matchEvidence: MatchEvidenceItem[]
  portrait: string
  bio: string
  workPhotos: WorkPhoto[]
  drawerWorkInYaba: string
  drawerSimilarJobs: string
  quote: string
  quoteAuthor: string
}

const ARTISANS: Artisan[] = [
  {
    id: 'tunde',
    name: 'Tunde Adeyemi',
    tier: 'Expert tier',
    tierBadgeClass: 'bg-[#e1edcf]',
    specialties: 'Kitchen tap repairs · Leak detection',
    rating: 4.8,
    reviews: 42,
    inYaba: true,
    matchEvidence: [
      { label: 'CURRENT LOCATION', value: 'In Yaba now' },
      { label: 'WORK IN YABA', value: '8 jobs in Yaba  ·  ★ 4.8' },
      { label: 'SIMILAR JOBS', value: '26 tap repairs  ·  ★ 4.5' },
    ],
    portrait: portraitTunde,
    bio: 'I repair leaking kitchen taps, replace worn fittings, and fix under-sink pipes. I’ll explain what needs replacing before I start.',
    workPhotos: [
      { src: workPhotoTapRepair, caption: 'Kitchen tap repair' },
      { src: workPhotoPipeRepair, caption: 'Under-sink pipe repair' },
      { src: workPhotoTapReplacement, caption: 'Tap replacement' },
    ],
    drawerWorkInYaba: '8 jobs  ·  ★ 4.8',
    drawerSimilarJobs: '26 tap repairs  ·  ★ 4.5',
    quote: 'He fixed the leak at the base and left the sink area spotless.',
    quoteAuthor: 'Yaba resident  ·  ★ 5.0',
  },
  {
    id: 'chidi',
    name: 'Chidi Okafor',
    tier: 'Skilled tier',
    tierBadgeClass: 'bg-[#e8eee3]',
    specialties: 'Pipe repairs · Tap replacement',
    rating: 4.3,
    reviews: 23,
    inYaba: false,
    matchEvidence: [
      { label: 'CURRENT LOCATION', value: 'Not in Yaba now' },
      { label: 'WORK IN YABA', value: '3 jobs in Yaba  ·  ★ 3.5' },
      { label: 'SIMILAR JOBS', value: '12 tap repairs  ·  ★ 4.6' },
    ],
    portrait: portraitChidi,
    bio: 'I handle pipe repairs and tap replacements across Lagos homes. I bring my own fittings and walk you through the cost before any work begins.',
    workPhotos: [
      { src: workPhotoPipeRepair, caption: 'Pipe repair' },
      { src: workPhotoTapReplacement, caption: 'Tap replacement' },
      { src: workPhotoTapRepair, caption: 'Fitting replacement' },
    ],
    drawerWorkInYaba: '3 jobs  ·  ★ 3.5',
    drawerSimilarJobs: '12 tap repairs  ·  ★ 4.6',
    quote: 'Chidi replaced our kitchen tap quickly and left everything clean.',
    quoteAuthor: 'Ikeja resident  ·  ★ 4.5',
  },
  {
    id: 'amina',
    name: 'Amina Bello',
    tier: 'Expert tier',
    tierBadgeClass: 'bg-[#e1edcf]',
    specialties: 'Fixture installation · Kitchen plumbing',
    rating: 4.7,
    reviews: 31,
    inYaba: false,
    matchEvidence: [
      { label: 'CURRENT LOCATION', value: 'Not in Yaba now' },
      { label: 'WORK IN YABA', value: 'No Yaba jobs yet' },
      { label: 'SIMILAR JOBS', value: '19 tap repairs  ·  ★ 4.7' },
    ],
    portrait: portraitAmina,
    bio: 'I install kitchen fixtures and handle full plumbing installs, from taps to sinks. I confirm every part with you before I buy it.',
    workPhotos: [
      { src: workPhotoTapReplacement, caption: 'Fixture installation' },
      { src: workPhotoTapRepair, caption: 'Kitchen plumbing' },
      { src: workPhotoPipeRepair, caption: 'Sink installation' },
    ],
    drawerWorkInYaba: 'No Yaba jobs yet',
    drawerSimilarJobs: '19 tap repairs  ·  ★ 4.7',
    quote: 'Amina installed our new sink and tap set perfectly, on time.',
    quoteAuthor: 'Lekki resident  ·  ★ 4.8',
  },
]

function Checkbox({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative mt-0.5 size-4 shrink-0"
    >
      {checked ? (
        <span className="flex size-4 items-center justify-center rounded-[4px] bg-brand">
          <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
            <path d="M2 6.2 4.8 9 10 3" stroke="#fffdf8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      ) : (
        <img src={checkboxUncheckedIcon} alt="" className="size-4" />
      )}
    </button>
  )
}

function ArtisanCard({
  artisan,
  isSelected,
  onViewProfile,
}: {
  artisan: Artisan
  isSelected: boolean
  onViewProfile: (id: ArtisanId) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onViewProfile(artisan.id)}
      className={`flex w-full flex-col items-start gap-[9px] rounded-[13px] border px-[15px] py-[11px] text-left transition-colors ${
        isSelected ? 'border-[#65806b] bg-[#f4f8ef]' : 'border-[#dadfd4] bg-cream hover:border-[#9bb1a0]'
      }`}
    >
      <div className="flex w-full items-center gap-[10px]">
        <div className="size-[46px] shrink-0 overflow-hidden rounded-[10px]">
          <img src={artisan.portrait} alt="" className="size-full object-cover" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <div className="flex items-center gap-[8px]">
            <p className="text-[17px] font-bold leading-[22px] text-[#192a20]">{artisan.name}</p>
            <span className={`shrink-0 rounded-full px-[9px] py-[4px] text-[11px] font-semibold text-brand ${artisan.tierBadgeClass}`}>
              {artisan.tier}
            </span>
          </div>
          <p className="text-[12px] text-brand-muted">{artisan.specialties}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-[3px] text-[12px] font-semibold">
          <p className="text-[#192a20]">{`★ ${artisan.rating.toFixed(1)}  (${artisan.reviews} reviews)`}</p>
          <p className="text-brand">{isSelected ? 'Profile open  ›' : 'View profile  ›'}</p>
        </div>
      </div>
      <div className="h-px w-full bg-[#dadfd4]" />
      <div className="flex w-full items-center gap-[10px]">
        {artisan.matchEvidence.map((item) => (
          <div key={item.label} className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <p className="text-[9px] font-bold tracking-[0.65px] text-brand-muted">{item.label}</p>
            <p className="text-[12px] font-semibold text-brand">{item.value}</p>
          </div>
        ))}
      </div>
    </button>
  )
}

function ArtisanContextChip({ artisan }: { artisan: Artisan }) {
  return (
    <div className="flex w-full items-center gap-[12px] rounded-[10px] bg-[#e9e5fc] p-[11px]">
      <div className="size-[43px] shrink-0 overflow-hidden rounded-[10px]">
        <img src={artisan.portrait} alt="" className="size-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-col gap-[3px]">
        <p className="whitespace-pre text-[13px] font-bold text-[#192a20]">{`${artisan.name}  ·  Yaba`}</p>
        <p className="whitespace-pre text-[12px] text-brand-muted">Plumbing  ·  Leaking kitchen tap</p>
      </div>
    </div>
  )
}

function ProfileDrawer({
  artisan,
  authStatus,
  onClose,
  onMessage,
}: {
  artisan: Artisan
  authStatus: AuthStatus
  onClose: () => void
  onMessage: () => void
}) {
  return (
    <aside className="fixed inset-y-0 right-0 z-30 flex w-full max-w-[480px] flex-col overflow-y-auto border-l border-[#dadfd4] bg-cream shadow-[-10px_0px_28px_0px_#17291f21]">
      <div className="flex w-full items-center justify-between px-[22px] py-[16px]">
        <p className="text-[11px] font-bold tracking-[1.05px] text-brand">ARTISAN PROFILE</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="flex size-[34px] items-center justify-center rounded-[8px] bg-[#e8eee3] text-[21px] font-semibold text-brand"
        >
          ×
        </button>
      </div>
      <div className="h-px w-full bg-[#dadfd4]" />

      <div className="flex flex-1 flex-col gap-[10px] px-[22px] pb-[16px] pt-[19px]">
        <div className="flex w-full items-center gap-[13px]">
          <div className="size-[66px] shrink-0 overflow-hidden rounded-[10px]">
            <img src={artisan.portrait} alt="" className="size-full object-cover" />
          </div>
          <div className="flex min-w-0 flex-col gap-[3px]">
            <p className="text-[29px] font-bold leading-[38px] text-[#192a20]">{artisan.name}</p>
            <p className="text-[13px] font-semibold text-brand-muted">{`Plumbing · ★ ${artisan.rating.toFixed(1)} (${artisan.reviews} reviews)`}</p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-[7px]">
          <span className={`rounded-full px-[9px] py-[4px] text-[11px] font-semibold text-brand ${artisan.tierBadgeClass}`}>
            {artisan.tier}
          </span>
          <span className="rounded-full bg-[#e9e5fc] px-[9px] py-[4px] text-[11px] font-semibold text-brand">ID verified</span>
          <span className="rounded-full bg-[#e8eee3] px-[9px] py-[4px] text-[11px] font-semibold text-brand">
            {artisan.inYaba ? 'In Yaba now' : 'Not in Yaba now'}
          </span>
        </div>

        <div className="h-px w-full bg-[#dadfd4]" />

        <div className="flex w-full flex-col gap-[8px]">
          <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#192a20]">Experience &amp; credentials</p>
          <div className="flex w-full flex-col rounded-[10px] border border-[#dadfd4] px-[12px] py-[4px]">
            <div className="flex h-[32px] w-full items-center justify-between text-[13px] text-brand-muted">
              <p className="font-semibold">Years of experience</p>
              <p>Not confirmed</p>
            </div>
            <div className="h-px w-full bg-[#dadfd4]" />
            <div className="flex h-[32px] w-full items-center justify-between text-[13px] text-brand-muted">
              <p className="font-semibold">Certificates</p>
              <p>Not confirmed</p>
            </div>
            <div className="h-px w-full bg-[#dadfd4]" />
            <div className="flex h-[32px] w-full items-center justify-between text-[13px] text-brand-muted">
              <p className="font-semibold">Skill assessments</p>
              <p>Results not confirmed</p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[8px]">
          <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#192a20]">Proof of work</p>
          <div className="flex w-full items-start gap-[10px]">
            {artisan.workPhotos.map((photo) => (
              <div key={photo.caption} className="flex flex-col gap-[5px]">
                <div className="h-[96px] w-[138px] overflow-hidden rounded-[10px]">
                  <img src={photo.src} alt="" className="size-full object-cover" />
                </div>
                <p className="text-[10px] font-semibold text-brand-muted">{photo.caption}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-[5px] py-[12px]">
          <p className="text-[16px] font-semibold text-[#192a20]">About {artisan.name.split(' ')[0]}</p>
          <p className="text-[14px] text-brand-muted">{artisan.bio}</p>
        </div>

        <div className="flex w-full items-center gap-[10px] rounded-[10px] bg-[#e6e5fe] p-[12px]">
          <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <p className="text-[11px] font-semibold text-brand-muted">Work in Yaba</p>
            <p className="whitespace-pre text-[13px] font-bold text-black">{artisan.drawerWorkInYaba}</p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <p className="text-[11px] font-semibold text-brand-muted">Similar jobs</p>
            <p className="whitespace-pre text-[13px] font-bold text-black">{artisan.drawerSimilarJobs}</p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-[4px]">
          <p className="text-[13px] font-bold text-[#192a20]">What a {artisan.inYaba ? 'Yaba' : 'nearby'} customer said</p>
          <p className="text-[12px] leading-[16px] text-brand-muted">“{artisan.quote}”</p>
          <p className="whitespace-pre text-[11px] font-semibold text-brand">{artisan.quoteAuthor}</p>
        </div>
      </div>

      <div className="h-px w-full bg-[#dadfd4]" />
      <div className="flex w-full flex-col gap-[8px] px-[22px] pb-[17px] pt-[16px]">
        {authStatus === 'none' ? (
          <>
            <button
              type="button"
              onClick={onMessage}
              className="flex w-full items-center justify-between rounded-[10px] bg-brand px-[16px] py-[14px] text-left text-cream"
            >
              <span className="text-[14px] font-bold">Message {artisan.name}</span>
              <span className="text-[17px]">→</span>
            </button>
            <p className="w-full text-center text-[12px] text-brand-muted">Sign in to send a message.</p>
          </>
        ) : (
          <>
            <div className="flex w-full items-center justify-between rounded-[10px] bg-brand px-[16px] py-[14px] text-cream opacity-60">
              <span className="text-[14px] font-bold">Message {artisan.name}</span>
              <span className="text-[17px]">→</span>
            </div>
            <p className="w-full text-center text-[12px] font-semibold text-brand">
              {authStatus === 'signedIn' ? 'Signed in. ' : 'Account created. '}
              Messaging is coming soon — thanks for trying Oníṣẹ́.
            </p>
          </>
        )}
      </div>
    </aside>
  )
}

function AuthDialog({
  eyebrow,
  title,
  description,
  artisan,
  email,
  password,
  agree,
  agreeLabel,
  passwordPlaceholder,
  onEmailChange,
  onPasswordChange,
  onAgreeChange,
  onClose,
  onSubmit,
  submitLabel,
  footer,
}: {
  eyebrow: string
  title: string
  description: string
  artisan: Artisan
  email: string
  password: string
  agree: boolean
  agreeLabel: ReactNode
  passwordPlaceholder: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onAgreeChange: (value: boolean) => void
  onClose: () => void
  onSubmit: (event: FormEvent) => void
  submitLabel: string
  footer: ReactNode
}) {
  const canSubmit = email.trim().length > 0 && password.trim().length > 0 && agree

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#001d21]/40 p-4" onClick={onClose}>
      <form
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
        className="flex w-full max-w-[500px] flex-col gap-[15px] rounded-[18px] border border-[#dadfd4] bg-cream px-[26px] py-[24px] shadow-[0px_16px_40px_0px_#17291f38]"
      >
        <div className="flex w-full items-center justify-between">
          <p className="whitespace-pre text-[10px] font-bold tracking-[1px] text-brand">{eyebrow}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex size-[32px] items-center justify-center rounded-[8px] bg-[#e9e5fc] text-[20px] font-semibold text-brand"
          >
            ×
          </button>
        </div>

        <div className="flex w-full flex-col gap-[5px]">
          <p className="text-[29px] font-semibold leading-[38px] tracking-[-0.06em] text-[#192a20]">{title}</p>
          <p className="text-[13px] text-brand-muted">{description}</p>
        </div>

        <ArtisanContextChip artisan={artisan} />

        <label className="flex w-full flex-col gap-[5px]">
          <span className="text-[12px] font-semibold text-[#192a20]">Email address</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[8px] border border-[#dadfd4] bg-cream p-[11px] text-[13px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
          />
        </label>

        <label className="flex w-full flex-col gap-[5px]">
          <span className="text-[12px] font-semibold text-[#192a20]">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
            placeholder={passwordPlaceholder}
            className="w-full rounded-[8px] border border-[#dadfd4] bg-cream p-[11px] text-[13px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
          />
        </label>

        <div className="flex w-full items-start gap-[8px]">
          <Checkbox checked={agree} onChange={onAgreeChange} />
          <p className="text-[12px] leading-[16px] tracking-[-0.02em] text-[#192a20]">{agreeLabel}</p>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="flex w-full items-center justify-between rounded-[10px] bg-brand px-[16px] py-[14px] text-left text-cream transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="text-[14px] font-bold tracking-[-0.02em]">{submitLabel}</span>
          <span className="text-[17px]">→</span>
        </button>

        <div className="flex w-full items-center justify-center gap-[5px] text-[12px]">{footer}</div>
      </form>
    </div>
  )
}

export default function CompareMatches() {
  const navigate = useNavigate()
  const [selectedArtisanId, setSelectedArtisanId] = useState<ArtisanId | null>(null)
  const [authModal, setAuthModal] = useState<AuthModal>('none')
  const [authStatus, setAuthStatus] = useState<AuthStatus>('none')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agree, setAgree] = useState(false)

  const selectedArtisan = ARTISANS.find((artisan) => artisan.id === selectedArtisanId) ?? null

  function resetForm() {
    setEmail('')
    setPassword('')
    setAgree(false)
  }

  function handleViewProfile(id: ArtisanId) {
    setSelectedArtisanId(id)
    setAuthModal('none')
    setAuthStatus('none')
    resetForm()
  }

  function handleCloseDrawer() {
    setSelectedArtisanId(null)
    setAuthModal('none')
    setAuthStatus('none')
    resetForm()
  }

  function handleSignInSubmit(event: FormEvent) {
    event.preventDefault()
    if (selectedArtisanId === 'tunde') {
      navigate('/job/chat')
      return
    }
    setAuthStatus('signedIn')
    setAuthModal('none')
  }

  function handleSignUpSubmit(event: FormEvent) {
    event.preventDefault()
    if (selectedArtisanId === 'tunde') {
      navigate('/job/chat')
      return
    }
    setAuthStatus('accountCreated')
    setAuthModal('none')
  }

  return (
    <FlowLayout activeStep={3} backTo="/describe-repair" backLabel="Back to your job">
      <div className={`flex w-full flex-col gap-[13px] transition-[padding] ${selectedArtisan ? 'lg:pr-[500px]' : ''}`}>
        <div className="flex flex-col gap-[3px]">
          <p className="text-[11px] font-bold tracking-[1.2px] text-brand">03 / MATCHES</p>
          <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.6px] text-[#192a20] md:text-[43px] md:leading-[57px]">
            Plumbers near Yaba
          </h1>
          <p className="text-[15px] text-brand-muted">Compare local work and experience with repairs like yours.</p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-[9px] rounded-[10px] bg-[#e8eee3] px-[12px] py-[8px]">
          <span className="rounded-full bg-[#e1edcf] px-[9px] py-[4px] text-[11px] font-semibold text-brand">Plumbing</span>
          <p className="flex-1 text-[13px] text-[#192a20]">My kitchen tap is leaking at the base.</p>
          <Link to="/describe-repair" className="text-[12px] font-semibold text-brand">
            Edit job
          </Link>
        </div>

        <div className="flex w-full flex-col gap-[10px]">
          <div className="flex w-full items-center justify-between">
            <p className="text-[13px] font-bold text-[#192a20]">3 artisans found</p>
            <p className="text-[12px] text-brand-muted">Sorted by relevance</p>
          </div>
          {ARTISANS.map((artisan) => (
            <ArtisanCard
              key={artisan.id}
              artisan={artisan}
              isSelected={artisan.id === selectedArtisanId}
              onViewProfile={handleViewProfile}
            />
          ))}
        </div>
      </div>

      {selectedArtisan && (
        <ProfileDrawer
          artisan={selectedArtisan}
          authStatus={authStatus}
          onClose={handleCloseDrawer}
          onMessage={() => setAuthModal('signin')}
        />
      )}

      {selectedArtisan && authModal === 'signin' && (
        <AuthDialog
          eyebrow="ONÍṢẸ́  /  RESIDENT SIGN-IN"
          title={`Sign in to message ${selectedArtisan.name.split(' ')[0]}`}
          description={`Sign in to send ${selectedArtisan.name.split(' ')[0]} a message about your repair.`}
          artisan={selectedArtisan}
          email={email}
          password={password}
          agree={agree}
          passwordPlaceholder="Enter your password"
          agreeLabel={
            <>
              By Signing in, you agree to Oníṣẹ́’s{' '}
              <span className="font-bold text-[#9e9af9] underline">Privacy policy</span> and{' '}
              <span className="font-bold text-[#9e9af9] underline">Terms &amp; Conditions</span>.
            </>
          }
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onAgreeChange={setAgree}
          onClose={() => setAuthModal('none')}
          onSubmit={handleSignInSubmit}
          submitLabel="Sign in to continue"
          footer={
            <>
              <span className="text-brand-muted">New to Oníṣẹ́?</span>
              <button
                type="button"
                onClick={() => {
                  setAuthModal('signup')
                }}
                className="font-bold text-brand"
              >
                Create an account
              </button>
            </>
          }
        />
      )}

      {selectedArtisan && authModal === 'signup' && (
        <AuthDialog
          eyebrow="ONÍṢẸ́ / CUSTOMER SIGNUP"
          title="Create your customer account"
          description={`Create an account to message ${selectedArtisan.name.split(' ')[0]} about your repair.`}
          artisan={selectedArtisan}
          email={email}
          password={password}
          agree={agree}
          passwordPlaceholder="Create a password"
          agreeLabel={<>I agree to Oníṣẹ́’s Privacy Policy and Terms &amp; Conditions.</>}
          onEmailChange={setEmail}
          onPasswordChange={setPassword}
          onAgreeChange={setAgree}
          onClose={() => setAuthModal('none')}
          onSubmit={handleSignUpSubmit}
          submitLabel="Create account and continue"
          footer={
            <>
              <span className="text-brand-muted">Already have an account?</span>
              <button
                type="button"
                onClick={() => {
                  setAuthModal('signin')
                }}
                className="font-bold text-brand"
              >
                Sign in
              </button>
            </>
          }
        />
      )}
    </FlowLayout>
  )
}
