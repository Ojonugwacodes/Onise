import { Link, useNavigate } from 'react-router-dom'
import ArtisanFlowLayout from '../../components/ArtisanFlowLayout'
import Button from '../../components/Button'

function DetailRow({ label, detail, highlight = false }: { label: string; detail: string; highlight?: boolean }) {
  return (
    <div className={`flex w-full flex-col gap-1 rounded-[9px] p-[13px] ${highlight ? 'bg-[#e6f1d7]' : 'bg-[#fcfaf7]'}`}>
      <p className="w-full text-[15px] font-bold text-[#192d23]">{label}</p>
      <p className="w-full text-[14px] text-brand-muted">{detail}</p>
    </div>
  )
}

export default function Tier2Credentials() {
  const navigate = useNavigate()

  return (
    <ArtisanFlowLayout active="verification" steps={[]} backTo="/artisan/verification" backLabel="Back to verification">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="w-full text-[12px] font-bold text-brand">ARTISAN SETUP / TIER 2 · OPTIONAL</p>
        <h1 className="w-full text-[32px] font-bold leading-[1.15] tracking-[-1px] text-[#192d23] md:text-[42px]">
          Add your trade credentials
        </h1>
        <p className="w-full text-[17px] text-brand-muted">
          Tier 2 is optional and does not replace the Tier 1 listing requirement.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[776px]">
          <h2 className="text-[23px] font-bold text-[#192d23]">Trade certificate and guarantor</h2>
          <DetailRow label="Trade certificate" detail="plumbing-trade-certificate.pdf · Example attachment" highlight />
          <DetailRow label="Guarantor name" detail="Bola Adebayo · Example contact" />
          <DetailRow label="Guarantor phone" detail="+234 ••• ••• 0184 · Example number" />
        </div>

        <div className="flex w-full flex-col gap-4 rounded-[16px] border border-[#dadfd2] bg-cream p-6 lg:max-w-[440px]">
          <h2 className="text-[23px] font-bold text-[#192d23]">Review your details</h2>
          <p className="text-[15px] text-brand-muted">
            Submit a relevant trade certificate and your guarantor’s details for review.
          </p>
          <Button variant="dark" onClick={() => navigate('/artisan/tier2/status')}>
            <span>Submit Tier 2 credentials</span>
            <span>→</span>
          </Button>
          <Link
            to="/artisan/verification"
            className="flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-xl border-2 border-[#001d2126] bg-cream px-4 py-[15px] text-[15px] font-bold text-ink hover:bg-brand-dark/5"
          >
            <span>Back to verification</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </ArtisanFlowLayout>
  )
}
