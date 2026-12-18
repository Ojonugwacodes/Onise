import { Link } from 'react-router-dom'
import bolt from '../assets/home/bolt.svg'

type Tab = 'messages' | 'jobs' | 'reviews'

const TABS: { key: Tab; label: string; to: string }[] = [
  { key: 'messages', label: 'Messages', to: '/job/chat' },
  { key: 'jobs', label: 'My jobs', to: '/jobs' },
  { key: 'reviews', label: 'My reviews', to: '/reviews' },
]

export default function AccountNavBar({ active }: { active: Tab }) {
  return (
    <header className="flex h-[92px] w-full items-center justify-between px-6 md:px-[100px]">
      <Link to="/" className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-[11px] bg-brand">
          <img src={bolt} alt="" className="size-5" />
        </span>
        <span className="font-semibold text-[18px] tracking-[-0.92px] text-brand-dark" style={{ fontVariationSettings: '"opsz" 14' }}>
          Oníṣẹ́
        </span>
      </Link>
      <nav className="flex items-center gap-[22px]">
        {TABS.map((tab) => (
          <Link
            key={tab.key}
            to={tab.to}
            className={`rounded-lg px-4 py-2.5 text-[14px] font-bold text-brand ${
              tab.key === active ? 'bg-lavender' : ''
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
