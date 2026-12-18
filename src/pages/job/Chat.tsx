import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'
import portraitTunde from '../../assets/job/chat/portrait-tunde-adeyemi.png'

type Sender = 'artisan' | 'customer'

interface PriceTag {
  label: string
  note: string
  variant: 'warn' | 'good'
}

interface ChatMessage {
  id: string
  sender: Sender
  text: ReactNode
  time: string
  delivered?: boolean
  priceTag?: PriceTag
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'customer',
    text: 'Hi Tunde, my kitchen tap is leaking at the base.',
    time: '10:40',
  },
  {
    id: 'm2',
    sender: 'artisan',
    text: (
      <>
        I can fix the leak. The labour would be <span className="font-bold text-[#70471b]">₦15,000</span>.
      </>
    ),
    time: '10:41',
    priceTag: { label: '₦15,000', note: 'Above the Lagos guide range', variant: 'warn' },
  },
  {
    id: 'm3',
    sender: 'customer',
    text: (
      <>
        Could we do <span className="font-bold text-[#203f30]">₦8,500</span> for labour instead?
      </>
    ),
    time: '10:43',
    delivered: true,
    priceTag: { label: '₦8,500', note: 'Within the Lagos guide range', variant: 'good' },
  },
  {
    id: 'm4',
    sender: 'artisan',
    text: (
      <>
        Yes, <span className="font-bold text-[#203f30]">₦8,500</span> works for labour. Parts are separate.
      </>
    ),
    time: '10:44',
    priceTag: { label: '₦8,500', note: 'Within the Lagos guide range', variant: 'good' },
  },
]

function formatTime(date: Date) {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function PriceTagChip({ tag }: { tag: PriceTag }) {
  const chipClass = tag.variant === 'warn' ? 'bg-[#f8e9cb] text-[#70471b]' : 'bg-[#e8f4d7] text-[#203f30]'
  const noteClass = tag.variant === 'warn' ? 'text-[#70471b]' : 'text-[#203f30]'
  return (
    <div className="flex w-full items-center gap-[7px]">
      <span className={`shrink-0 whitespace-nowrap rounded-[6px] px-[9px] py-[5px] text-[11px] font-bold ${chipClass}`}>
        {tag.label}
      </span>
      <p className={`text-[12px] font-bold ${noteClass}`}>{tag.note}</p>
    </div>
  )
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isCustomer = message.sender === 'customer'
  return (
    <div className={`flex w-full items-center ${isCustomer ? 'justify-end' : ''}`}>
      <div className="flex w-[405px] max-w-full flex-col gap-1">
        <div
          className={`flex w-full flex-col gap-[3px] rounded-[11px] px-[11px] py-[7px] ${
            isCustomer ? 'bg-[#e9e5fc]' : 'bg-[#e8eee3]'
          }`}
        >
          <p className="w-full text-[14px] leading-[19px] text-[#192a20]">{message.text}</p>
          {message.priceTag && <PriceTagChip tag={message.priceTag} />}
        </div>
        <p className={`text-[11px] text-brand-muted ${isCustomer ? 'text-right' : ''}`}>
          {message.time}
          {message.delivered ? '  ✓✓' : ''}
        </p>
      </div>
    </div>
  )
}

export default function Chat() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [draft, setDraft] = useState('')

  function sendMessage() {
    const text = draft.trim()
    if (!text) return
    setMessages((prev) => [
      ...prev,
      {
        id: `customer-${Date.now()}`,
        sender: 'customer',
        text,
        time: formatTime(new Date()),
        delivered: true,
      },
    ])
    setDraft('')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    sendMessage()
  }

  return (
    <AccountFlowLayout
      active="messages"
      backTo="/compare-matches"
      backLabel="Artisan profile"
      steps={[
        { label: '01  Chat', state: 'active' },
        { label: '02  Consultation', state: 'upcoming' },
        { label: '03  Quote', state: 'upcoming' },
        { label: '04  Materials', state: 'upcoming' },
        { label: '05  Payment', state: 'upcoming' },
        { label: '06  Job', state: 'upcoming' },
      ]}
    >
      <div className="flex flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / MESSAGING</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Chat with Tunde
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Keep your quote, price checks and booking in one conversation.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        {/* Inbox sidebar */}
        <div className="flex w-full shrink-0 flex-col items-start gap-3 rounded-[14px] border border-[#dadfd4] bg-cream p-[15px] lg:w-[230px]">
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Inbox</p>
          <div className="flex w-full flex-col gap-[5px]">
            <p className="text-[13px] font-bold leading-[18px] text-[#192a20]">Search messages</p>
            <input
              type="text"
              placeholder="Search by name"
              className="w-full rounded-[8px] border border-[#dadfd4] bg-cream px-[13px] py-[11px] text-[14px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
            />
          </div>
          <div className="flex w-full flex-col items-start rounded-[14px] border border-[#dadfd4] bg-[#e8eee3] p-[10px]">
            <div className="flex w-full items-center gap-[9px]">
              <div className="size-8 shrink-0 overflow-hidden rounded-[10px]">
                <img src={portraitTunde} alt="" className="size-full object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <p className="truncate text-[14px] font-bold leading-[19px] text-[#192a20]">Tunde Adeyemi</p>
                <p className="truncate text-[13px] leading-[18px] text-brand-muted">Tap repair</p>
              </div>
            </div>
          </div>
          <p className="text-[13px] leading-[18px] text-brand-muted">1 active conversation</p>
        </div>

        {/* Conversation */}
        <div className="flex w-full min-w-0 flex-1 flex-col items-start gap-2 rounded-[14px] border border-[#dadfd4] bg-cream p-[17px]">
          <div className="flex w-full items-center gap-[9px]">
            <div className="size-[42px] shrink-0 overflow-hidden rounded-[10px]">
              <img src={portraitTunde} alt="" className="size-full object-cover" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <p className="text-[16px] font-bold leading-[22px] text-[#192a20]">Tunde Adeyemi</p>
              <p className="text-[13px] leading-[18px] text-brand-muted">Plumber · Yaba</p>
            </div>
          </div>
          <div className="h-px w-full bg-[#dadfd4]" />
          <div className="flex w-full items-center justify-center">
            <p className="text-[12px] font-semibold leading-[17px] text-brand-muted">Today</p>
          </div>

          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          <div className="h-px w-full bg-[#dadfd4]" />
          <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
            <button
              type="button"
              className="shrink-0 rounded-[8px] border border-[#dadfd4] bg-cream px-[15px] py-[12px] text-[15px] font-bold text-brand"
            >
              + Attach
            </button>
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write a message…"
              className="min-w-0 flex-1 rounded-[8px] border border-[#dadfd4] bg-cream px-3 py-[11px] text-[13px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
            />
            <button
              type="submit"
              className="shrink-0 rounded-[8px] bg-brand px-[15px] py-[12px] text-[15px] font-bold text-white hover:brightness-110"
            >
              Send
            </button>
          </form>
        </div>

        {/* Lagos price check */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[13px] rounded-[14px] border border-[#dadfd4] bg-cream p-[19px] lg:w-[338px]">
          <p className="text-[11px] font-bold tracking-[1.12px] text-brand">LAGOS PRICE CHECK</p>
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Fix a leaking tap</p>
          <span className="rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
            Labour only
          </span>
          <div className="h-px w-full bg-[#dadfd4]" />
          <div className="flex w-full items-center gap-[10px] text-[14px] leading-[19px]">
            <p className="flex-1 text-brand-muted">Guide range</p>
            <p className="shrink-0 font-bold text-brand">₦5,000–₦12,000</p>
          </div>
          <div className="flex w-full items-center gap-[10px] font-bold">
            <p className="flex-1 text-[16px] leading-[22px] text-[#192a20]">Suggested midpoint</p>
            <p className="shrink-0 text-[19px] leading-[26px] text-brand">₦8,500</p>
          </div>
          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8eee3] px-[14px] py-3">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">Compare like for like</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              Above range is a prompt to ask for a breakdown, not a verdict. Parts are checked separately when a
              benchmark exists.
            </p>
          </div>
          <p className="text-[13px] leading-[18px] text-brand-muted">
            Source: BetaWork Nigeria · Lagos guide · Nov 2026
          </p>
          <Button variant="dark" className="w-full" onClick={() => navigate('/job/consultation')}>
            <span>Book consultation</span>
            <span className="text-[#cbec95]">→</span>
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
