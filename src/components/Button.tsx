import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'dark'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

const base = 'inline-flex items-center font-medium tracking-[-0.5px] transition-colors'

const variants: Record<Variant, string> = {
  primary: 'h-12 justify-center rounded-lg px-4 text-[16px] bg-lavender text-ink border-2 border-[#001d2126] hover:brightness-95',
  outline: 'h-12 justify-center rounded-lg px-4 text-[16px] border-2 border-[#001d21e6] text-ink bg-transparent hover:bg-brand-dark/5',
  dark: 'min-h-[52px] w-full justify-between gap-2.5 rounded-xl px-4 py-[15px] text-[15px] font-bold bg-brand text-cream hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50',
}

export default function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
