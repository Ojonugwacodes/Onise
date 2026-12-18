import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlowLayout from '../components/FlowLayout'
import lockIcon from '../assets/neighbourhood/lock-icon.svg'
import searchIcon from '../assets/neighbourhood/search-icon.svg'
import pinIcon from '../assets/neighbourhood/pin-icon.svg'
import checkIcon from '../assets/neighbourhood/check-icon.svg'
import chevronIcon from '../assets/neighbourhood/chevron-icon.svg'
import arrowIcon from '../assets/neighbourhood/arrow-icon.svg'

interface Neighbourhood {
  id: string
  name: string
  district: string
}

const NEIGHBOURHOODS: Neighbourhood[] = [
  { id: 'yaba', name: 'Yaba', district: 'Lagos Mainland' },
  { id: 'surulere', name: 'Surulere', district: 'Lagos Mainland' },
  { id: 'ikeja', name: 'Ikeja', district: 'Lagos Mainland' },
  { id: 'lekki-phase-1', name: 'Lekki Phase 1', district: 'Lekki Peninsula' },
  { id: 'ikoyi', name: 'Ikoyi', district: 'Lagos Island' },
  { id: 'victoria-island', name: 'Victoria Island', district: 'Lagos Island' },
  { id: 'ajah', name: 'Ajah', district: 'Eti-Osa' },
]

export default function ChooseNeighbourhood() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState('yaba')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return NEIGHBOURHOODS
    return NEIGHBOURHOODS.filter(
      (n) => n.name.toLowerCase().includes(q) || n.district.toLowerCase().includes(q),
    )
  }, [query])

  const selected = NEIGHBOURHOODS.find((n) => n.id === selectedId)

  return (
    <FlowLayout activeStep={1} backTo="/">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-bold tracking-[1.1px] text-brand">01 / LOCATION</p>
            <h1 className="text-[40px] font-bold leading-[1.06] tracking-[-1.4px] text-[#192a20] md:text-[54px] md:leading-[57px]">
              Where in Lagos?
            </h1>
            <p className="text-[17px] leading-6 text-brand-muted">
              Choose the neighbourhood where you need the work done.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-[#edf1e7] px-3.5 py-3.5">
            <img src={lockIcon} alt="" className="size-[18px] shrink-0" />
            <div className="flex flex-col gap-0.5 text-[13px] leading-[18px]">
              <p className="font-bold text-[#192a20]">No exact address needed</p>
              <p className="text-brand-muted">You can share it later when you&rsquo;re ready to book.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-[18px] border border-[#dadfd4] bg-cream p-[22px]">
          <label className="flex items-center gap-2.5 rounded-[11px] border border-[#dadfd4] bg-cream p-[13px]">
            <img src={searchIcon} alt="" className="size-5 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Lagos neighbourhoods"
              className="w-full bg-transparent text-[14px] text-[#192a20] placeholder:text-brand-muted focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-bold tracking-[1.1px] text-brand">
              {query.trim() ? `${filtered.length} RESULT${filtered.length === 1 ? '' : 'S'}` : 'POPULAR AREAS'}
            </p>

            {filtered.length === 0 && (
              <p className="py-4 text-center text-[13px] text-brand-muted">
                No neighbourhoods match &ldquo;{query}&rdquo;.
              </p>
            )}

            {filtered.map((n) => {
              const isSelected = n.id === selectedId
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedId(n.id)}
                  className={`flex w-full items-center gap-2.5 rounded-[11px] border px-2.5 py-2 text-left transition-colors ${
                    isSelected ? 'border-brand bg-[#e8f4d7]' : 'border-[#dadfd4] bg-cream hover:bg-[#edf1e7]'
                  }`}
                >
                  <span
                    className={`flex size-[34px] shrink-0 items-center justify-center rounded-[10px] ${
                      isSelected ? 'bg-[#cbec95]' : 'bg-[#edf1e7]'
                    }`}
                  >
                    <img src={pinIcon} alt="" className="size-[17px]" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-px">
                    <span className="text-[14px] font-bold text-[#192a20]">{n.name}</span>
                    <span className="text-[12px] text-brand-muted">{n.district}</span>
                  </span>
                  <img
                    src={isSelected ? checkIcon : chevronIcon}
                    alt=""
                    className={isSelected ? 'size-[19px] shrink-0' : 'size-4 shrink-0'}
                  />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            disabled={!selected}
            onClick={() => navigate('/describe-repair')}
            className="flex w-full items-center gap-2.5 rounded-xl bg-brand px-4 py-[15px] text-left text-cream transition-colors hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="flex-1 text-[15px] font-bold">
              Continue with {selected ? selected.name : 'a neighbourhood'}
            </span>
            <img src={arrowIcon} alt="" className="size-[22px] shrink-0" />
          </button>
        </div>
      </div>
    </FlowLayout>
  )
}
