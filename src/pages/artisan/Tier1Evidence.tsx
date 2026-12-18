import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

const LOCATION_TYPES = ['Workshop', 'Operating base']

function UploadField({
  label,
  hint,
  fileName,
  accept,
  onSelect,
}: {
  label: string
  hint: string
  fileName: string | null
  accept?: string
  onSelect: (fileName: string) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const attached = Boolean(fileName)

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0]
          if (file) onSelect(file.name)
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`flex w-full items-center gap-[9px] rounded-[8px] border p-[10px] text-left ${
          attached ? 'border-[#dadfd4] bg-[#eaf0e7]' : 'border-dashed border-[#a6b6a6] bg-[#f8f8f1]'
        }`}
      >
        <span
          className={`flex size-[24px] shrink-0 items-center justify-center text-[14px] font-bold text-brand ${
            attached ? 'bg-[#e6f1d6]' : 'bg-[#eaf0e7]'
          }`}
        >
          {attached ? '✓' : '↑'}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-px">
          <span className="truncate text-[13px] font-bold text-brand">{attached ? fileName : label}</span>
          <span className="truncate text-[11px] text-brand-muted">{attached ? 'Attached' : hint}</span>
        </span>
        <span className="shrink-0 text-[12px] font-bold text-brand">{attached ? 'Replace' : 'Browse'}</span>
      </button>
    </div>
  )
}

function SectionCard({
  number,
  title,
  description,
  children,
  className = '',
}: {
  number: string
  title: string
  description: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-[10px] rounded-[12px] border border-[#dadfd4] bg-cream p-[16px] ${className}`}>
      <div className="flex w-full items-center gap-[9px]">
        <span className="shrink-0 rounded-[6px] bg-[#ebe7f8] px-[8px] py-[5px] text-[11px] font-bold text-brand">{number}</span>
        <p className="flex-1 text-[17px] font-bold text-[#192a20]">{title}</p>
      </div>
      <p className="w-full text-[13px] text-brand-muted">{description}</p>
      {children}
    </div>
  )
}

export default function Tier1Evidence() {
  const navigate = useNavigate()

  const [idFile, setIdFile] = useState<string | null>(null)
  const [nin, setNin] = useState('')
  const [workPhoto, setWorkPhoto] = useState<string | null>(null)
  const [workVideo, setWorkVideo] = useState<string | null>(null)
  const [locationType, setLocationType] = useState('')
  const [streetAddress, setStreetAddress] = useState('')
  const [locationEvidence, setLocationEvidence] = useState<string | null>(null)

  const idReady = Boolean(idFile)
  const ninReady = nin.trim().length > 0
  const workReady = Boolean(workPhoto) && Boolean(workVideo)
  const locationReady = Boolean(locationType) && streetAddress.trim().length > 0 && Boolean(locationEvidence)

  const sections = [
    { label: 'Government-issued ID', ready: idReady },
    { label: 'NIN', ready: ninReady },
    { label: 'Past-work photos and video', ready: workReady },
    { label: 'Work location and evidence', ready: locationReady },
  ]
  const readyCount = sections.filter((section) => section.ready).length
  const allReady = readyCount === 4

  return (
    <ArtisanFlowLayout
      active="verification"
      steps={[
        { label: 'Contact', state: 'done' },
        { label: '02  Verification', state: 'active' },
      ]}
      backTo="/artisan/verification"
      backLabel="Back to verification"
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[11px] font-bold tracking-[1.1px] text-brand">ARTISAN SETUP / REQUIRED FOR LISTING</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          Submit your Tier 1 evidence
        </h1>
        <p className="w-full text-[16px] leading-[22px] text-brand-muted">
          Add your ID, NIN, past work and operating location. You’ll review everything before submitting.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-[12px]">
          <div className="flex w-full flex-col gap-[12px] md:flex-row">
            <SectionCard
              number="01"
              title="Government-issued ID"
              description="Use a clear image with your details visible."
              className="md:flex-1"
            >
              <UploadField label="Upload ID" hint="Drag a file here or browse" fileName={idFile} accept="image/*" onSelect={setIdFile} />
            </SectionCard>

            <SectionCard
              number="02"
              title="National Identification Number"
              description="Enter your NIN as shown on your record."
              className="md:flex-1"
            >
              <div className="flex w-full flex-col gap-[5px]">
                <label htmlFor="nin" className="w-full text-[12px] font-bold text-[#192a20]">
                  NIN
                </label>
                <input
                  id="nin"
                  type="text"
                  value={nin}
                  onChange={(event) => setNin(event.target.value)}
                  placeholder="Enter your NIN"
                  className="w-full rounded-[7px] border border-[#dadfd4] bg-cream p-[10px] text-[13px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
                />
              </div>
            </SectionCard>
          </div>

          <SectionCard number="03" title="Proof of past work" description="Show completed jobs with photos and a video.">
            <div className="flex w-full flex-col gap-[10px] md:flex-row">
              <UploadField
                label="Upload photos"
                hint="Drag files here or browse"
                fileName={workPhoto}
                accept="image/*"
                onSelect={setWorkPhoto}
              />
              <UploadField
                label="Upload video"
                hint="Drag a file here or browse"
                fileName={workVideo}
                accept="video/*"
                onSelect={setWorkVideo}
              />
            </div>
          </SectionCard>

          <SectionCard
            number="04"
            title="Workshop or operating base"
            description="No workshop? Use the address of the base you work from."
          >
            <div className="flex w-full flex-col gap-[10px] md:flex-row">
              <div className="flex w-full flex-col gap-[5px] md:w-[235px] md:shrink-0">
                <label htmlFor="location-type" className="w-full text-[12px] font-bold text-[#192a20]">
                  Location type
                </label>
                <select
                  id="location-type"
                  value={locationType}
                  onChange={(event) => setLocationType(event.target.value)}
                  className={`w-full rounded-[7px] border border-[#dadfd4] bg-cream p-[10px] text-[13px] outline-none focus:border-brand ${
                    locationType ? 'text-[#192a20]' : 'text-brand-muted'
                  }`}
                >
                  <option value="" disabled>
                    Choose a location type
                  </option>
                  {LOCATION_TYPES.map((type) => (
                    <option key={type} value={type} className="text-[#192a20]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex w-full min-w-0 flex-1 flex-col gap-[5px]">
                <label htmlFor="street-address" className="w-full text-[12px] font-bold text-[#192a20]">
                  Street address and neighbourhood
                </label>
                <input
                  id="street-address"
                  type="text"
                  value={streetAddress}
                  onChange={(event) => setStreetAddress(event.target.value)}
                  placeholder="Enter street address and neighbourhood"
                  className="w-full rounded-[7px] border border-[#dadfd4] bg-cream p-[10px] text-[13px] text-[#192a20] outline-none placeholder:text-brand-muted focus:border-brand"
                />
              </div>
            </div>
            <UploadField
              label="Upload location evidence"
              hint="For example, a photo of your workshop or operating base."
              fileName={locationEvidence}
              accept="image/*"
              onSelect={setLocationEvidence}
            />
          </SectionCard>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[12px] lg:w-[330px]">
          <div className="flex w-full flex-col gap-[12px] rounded-[12px] border border-[#dadfd4] bg-cream p-[18px]">
            <p className="w-full text-[11px] font-bold text-brand">TIER 1 / LISTING REQUIREMENTS</p>
            <p className="w-full text-[24px] font-bold text-[#192a20]">{allReady ? 'Ready to review' : 'Your submission'}</p>

            <div className="flex w-full items-start">
              <p className="flex-1 text-[13px] font-bold text-brand">{readyCount} of 4 sections ready</p>
            </div>
            <div className="flex w-full items-start gap-[5px]">
              {sections.map((section, index) => (
                <div
                  key={section.label}
                  className={`h-[5px] flex-1 rounded-[3px] ${index < readyCount ? 'bg-brand' : 'bg-[#e9ebe4]'}`}
                />
              ))}
            </div>

            <div className="flex w-full flex-col gap-[8px]">
              {sections.map((section) => (
                <div key={section.label} className="flex w-full items-start gap-[10px]">
                  <p className="flex-1 text-[13px] text-[#192a20]">{section.label}</p>
                  <p className={`shrink-0 text-[12px] font-bold ${section.ready ? 'text-brand' : 'text-brand-muted'}`}>
                    {section.ready ? '✓ Ready' : 'Needed'}
                  </p>
                </div>
              ))}
            </div>

            <Button
              variant="dark"
              disabled={!allReady}
              onClick={() => allReady && navigate('/artisan/tier1/review')}
            >
              <span>Review submission</span>
              {allReady && <span>→</span>}
            </Button>

            <p className="w-full text-[12px] text-brand-muted">
              {allReady
                ? 'Nothing is sent until you submit on the next screen.'
                : 'Complete all four sections to review your evidence.'}
            </p>
          </div>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
