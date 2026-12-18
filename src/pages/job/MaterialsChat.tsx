import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'
import portraitTunde from '../../assets/job/materials-chat/portrait-tunde-adeyemi.png'

type Sender = 'artisan' | 'customer'

interface ChatMessage {
  id: string
  sender: Sender
  text: string
  time: string
  delivered?: boolean
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'customer',
    text: 'Can you source the tap washer kit for the repair?',
    time: '10:40',
  },
  {
    id: 'm2',
    sender: 'artisan',
    text: 'Yes, the washer kit will cost ₦2,500.',
    time: '10:41',
  },
  {
    id: 'm3',
    sender: 'customer',
    text: 'Does that keep labour separate at ₦8,500?',
    time: '10:43',
    delivered: true,
  },
  {
    id: 'm4',
    sender: 'artisan',
    text: 'Yes. ₦2,500 for the kit and ₦8,500 for labour.',
    time: '10:44',
  },
]

function formatTime(date: Date) {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isCustomer = message.sender === 'customer'
  return (
    <div className={`flex w-full items-center ${isCustomer ? 'justify-end' : ''}`}>
      <div className="flex w-[405px] max-w-full flex-col gap-1">
        <div
          className={`flex w-full flex-col items-start rounded-[11px] px-[11px] py-[7px] ${
            isCustomer ? 'bg-[#e9e5fc]' : 'bg-[#e8eee3]'
          }`}
        >
          <p className="w-full text-[14px] leading-[19px] text-[#192a20]">{message.text}</p>
        </div>
        <p className={`text-[11px] text-brand-muted ${isCustomer ? 'text-right' : ''}`}>
          {message.time}
          {message.delivered ? '  ✓✓' : ''}
        </p>
      </div>
    </div>
  )
}

export default function MaterialsChat() {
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
      backTo="/job/materials"
      backLabel="Back to materials"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'done' },
        { label: '04  Materials', state: 'active' },
        { label: '05  Payment', state: 'upcoming' },
        { label: '06  Job', state: 'upcoming' },
      ]}
    >
      <div className="flex flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">JOB ON-1042 / MATERIALS CHAT</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          Agree on a materials price
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Agree on the washer kit price with Tunde before confirming the invoice.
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

        {/* Materials / Agreed in chat */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[13px] rounded-[14px] border border-[#dadfd4] bg-cream p-[19px] lg:w-[338px]">
          <p className="text-[11px] font-bold tracking-[1.12px] text-brand">MATERIALS / AGREED IN CHAT</p>
          <p className="text-[23px] font-bold leading-[31px] text-[#192a20]">Tap washer kit</p>
          <span className="rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
            Materials only
          </span>
          <div className="h-px w-full bg-[#dadfd4]" />
          <div className="flex w-full items-center gap-[10px] text-[14px] leading-[19px]">
            <p className="flex-1 text-brand-muted">Item benchmark</p>
            <p className="shrink-0 font-bold text-brand">Unavailable</p>
          </div>
          <div className="flex w-full items-center gap-[10px] font-bold">
            <p className="flex-1 text-[16px] leading-[22px] text-[#192a20]">Agreed item price</p>
            <p className="shrink-0 text-[19px] leading-[26px] text-brand">₦2,500</p>
          </div>
          <div className="flex w-full flex-col gap-1 rounded-[9px] bg-[#e8eee3] px-[14px] py-3">
            <p className="text-[14px] font-bold leading-[19px] text-[#192a20]">Labour is separate</p>
            <p className="text-[13px] leading-[18px] text-brand-muted">
              The agreed ₦2,500 for the kit is separate from the ₦8,500 labour quote.
            </p>
          </div>
          <p className="text-[13px] leading-[18px] text-brand-muted">Example agreement for Job ON-1042.</p>
          <Button variant="dark" className="w-full" onClick={() => navigate('/job/materials-confirm')}>
            <span>Review agreed price</span>
            <span className="text-[#cbec95]">→</span>
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
