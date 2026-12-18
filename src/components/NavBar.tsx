import { Link } from 'react-router-dom'
import bolt from '../assets/home/bolt.svg'
import Button from './Button'

interface NavBarProps {
  linkLabel?: string
  linkTo?: string
  buttonLabel?: string
  buttonTo?: string
}

export default function NavBar({
  linkLabel = 'Log into your account',
  linkTo = '/',
  buttonLabel = 'Register',
  buttonTo = '/',
}: NavBarProps) {
  return (
    <header className="w-full bg-cream px-6 pt-6 md:px-[100px]">
      <div className="flex items-center justify-between py-2.5">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-[11px] bg-brand">
            <img src={bolt} alt="" className="size-5" />
          </span>
          <span
            className="font-semibold text-[22px] tracking-[-0.92px] text-brand-dark"
            style={{ fontVariationSettings: '"opsz" 14' }}
          >
            Oníṣẹ́
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link to={linkTo} className="px-4 text-[16px] font-medium tracking-[-0.5px] text-ink">
            {linkLabel}
          </Link>
          <Link to={buttonTo}>
            <Button variant="primary">{buttonLabel}</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
