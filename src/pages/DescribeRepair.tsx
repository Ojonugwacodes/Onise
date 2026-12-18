import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FlowLayout from '../components/FlowLayout'
import Button from '../components/Button'
import quoteIcon from '../assets/describe-repair/quote-icon.svg'
import dropdownChevron from '../assets/describe-repair/dropdown-chevron.svg'
import removeIcon from '../assets/describe-repair/remove-icon.svg'
import arrowIcon from '../assets/describe-repair/arrow-icon.svg'

const AVAILABLE_SERVICES = ['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Cleaning', 'AC Repair']
const INITIAL_SERVICES = ['Plumbing']
const INITIAL_DESCRIPTION = 'My kitchen tap is leaking at the base.'

export default function DescribeRepair() {
  const navigate = useNavigate()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [services, setServices] = useState<string[]>(INITIAL_SERVICES)
  const [description, setDescription] = useState(INITIAL_DESCRIPTION)

  const addService = (service: string) => {
    setServices((prev) => (prev.includes(service) ? prev : [...prev, service]))
    setPickerOpen(false)
  }

  const removeService = (service: string) => {
    setServices((prev) => prev.filter((s) => s !== service))
  }

  const remainingServices = AVAILABLE_SERVICES.filter((s) => !services.includes(s))

  return (
    <FlowLayout activeStep={2} backTo="/neighbourhood">
      <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
        <div className="flex w-full flex-1 flex-col gap-[22px]">
          <div className="flex w-full flex-col gap-2">
            <p className="text-[11px] font-bold tracking-[1.1px] text-brand">02 / YOUR JOB</p>
            <h1 className="text-[40px] font-bold leading-[1.1] tracking-[-1.4px] text-[#192a20] md:text-[54px] md:leading-[57px]">
              What needs fixing?
            </h1>
            <p className="text-[17px] leading-6 text-brand-muted">
              Pick a service so we can find artisans who&rsquo;ve done similar work.
            </p>
          </div>

          <div className="flex w-full items-start gap-2.5 rounded-xl bg-[#edf1e7] px-3.5 py-3.5">
            <img src={quoteIcon} alt="" className="size-[18px] shrink-0" />
            <div className="flex flex-1 flex-col gap-[3px] text-[13px] leading-[18px]">
              <p className="font-bold text-[#192a20]">Get a quote before you commit</p>
              <p className="text-brand-muted">Review labour, materials and any call-out fee before paying.</p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col gap-4 rounded-[18px] border border-[#dadfd4] bg-cream p-[22px]">
          <div className="relative flex w-full flex-col items-start">
            <button
              type="button"
              onClick={() => setPickerOpen((open) => !open)}
              aria-expanded={pickerOpen}
              className="flex w-full items-center gap-2.5 rounded-[11px] border border-[#dadfd4] bg-cream p-[13px] text-left"
            >
              <span className="flex-1 text-[15px] font-semibold text-[#192a20]">Add a service</span>
              <img
                src={dropdownChevron}
                alt=""
                className={`size-5 shrink-0 transition-transform ${pickerOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {pickerOpen && (
              <div className="absolute top-[calc(100%+6px)] z-10 flex w-full flex-col gap-1 rounded-[11px] border border-[#dadfd4] bg-cream p-1.5 shadow-md">
                {remainingServices.length === 0 ? (
                  <p className="px-2.5 py-2 text-[13px] text-brand-muted">All services added</p>
                ) : (
                  remainingServices.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => addService(service)}
                      className="rounded-[8px] px-2.5 py-2 text-left text-[14px] font-medium text-[#192a20] hover:bg-[#edf1e7]"
                    >
                      {service}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="flex w-full flex-col gap-1.5">
            <p className="w-full text-[13px] font-semibold text-[#192a20]">Selected services</p>
            {services.length === 0 ? (
              <p className="text-[13px] text-brand-muted">No services selected yet.</p>
            ) : (
              <div className="flex flex-wrap items-start gap-2">
                {services.map((service) => (
                  <div
                    key={service}
                    className="flex h-9 items-center gap-0.5 rounded-[18px] bg-[#e8f4d7] py-1 pl-3 pr-1"
                  >
                    <span className="text-[13px] font-semibold text-[#192a20]">{service}</span>
                    <button
                      type="button"
                      onClick={() => removeService(service)}
                      aria-label={`Remove ${service}`}
                      className="flex size-8 shrink-0 items-center justify-center"
                    >
                      <img src={removeIcon} alt="" className="size-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex w-full flex-col gap-[7px]">
            <div className="flex w-full items-center gap-2">
              <label htmlFor="job-description" className="flex-1 text-[14px] font-bold text-[#192a20]">
                Tell us a little more
              </label>
              <span className="whitespace-nowrap text-[12px] text-brand-muted">Optional</span>
            </div>
            <textarea
              id="job-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe the job so artisans know what to expect..."
              className="min-h-[88px] w-full resize-none rounded-[11px] border border-[#dadfd4] bg-cream p-3 text-[14px] text-[#192a20] placeholder:text-brand-muted focus:outline-none"
            />
          </div>

          <Button variant="dark" disabled={services.length === 0} onClick={() => navigate('/compare-matches')}>
            <span className="flex-1 text-left">See my matches</span>
            <img src={arrowIcon} alt="" className="size-[22px] shrink-0" />
          </Button>
        </div>
      </div>
    </FlowLayout>
  )
}
