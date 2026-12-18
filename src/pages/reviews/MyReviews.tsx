import { Link, useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

interface PastReview {
  id: string
  job: string
  artisan: string
  date: string
  location: string
  rating: number
  quote: string
  to?: string
}

const PAST_REVIEWS: PastReview[] = [
  {
    id: 'kitchen-tap-repair',
    job: 'Kitchen tap repair',
    artisan: 'Tunde Adeyemi',
    date: '12 Dec 2026',
    location: 'Yaba',
    rating: 5,
    quote: 'Tunde explained what needed replacing and checked the tap for leaks before leaving.',
    to: '/reviews/kitchen-tap-repair',
  },
  {
    id: 'sink-drain-repair',
    job: 'Sink drain repair',
    artisan: 'Chidi Okafor',
    date: '18 Nov 2026',
    location: 'Yaba',
    rating: 4,
    quote: 'The sink drains properly now, and the labour and materials were listed separately.',
  },
]

export default function MyReviews() {
  const navigate = useNavigate()

  return (
    <AccountFlowLayout active="reviews" backTo="/jobs" backLabel="Back to my jobs">
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.12px] text-brand">CUSTOMER ACCOUNT / REVIEWS</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.4px] text-[#192a20] md:text-[43px] md:leading-[58px]">
          My past reviews
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          See the reviews you’ve written for artisans after previous jobs.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6">
          <div className="flex w-full items-center gap-2.5">
            <p className="flex-1 text-[24px] font-bold leading-[33px] text-[#192a20]">Reviews you’ve written</p>
            <span className="shrink-0 rounded-[6px] bg-[#e9e5fc] px-[9px] py-[5px] text-[11px] font-bold text-brand">
              Sample history
            </span>
          </div>
          <div className="h-px w-full bg-[#dadfd4]" />

          {PAST_REVIEWS.map((review, index) => {
            const content = (
              <>
                <div className="flex w-full items-center gap-2.5">
                  <p className="flex-1 text-[16px] font-bold leading-[22px] text-[#192a20]">
                    {review.job}
                    {review.to ? ' →' : ''}
                  </p>
                  <p className="shrink-0 whitespace-pre text-[19px] font-bold leading-[26px] text-brand">{`★  ${review.rating} / 5`}</p>
                </div>
                <p className="w-full text-[13px] leading-[18px] text-brand-muted">
                  {review.artisan} · {review.date} · {review.location}
                </p>
                <p className="w-full text-[15px] leading-[21px] text-[#192a20]">“{review.quote}”</p>
              </>
            )

            return (
              <div key={review.id} className="flex w-full flex-col items-start gap-4">
                {review.to ? (
                  <Link to={review.to} className="flex w-full flex-col items-start gap-4">
                    {content}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.alert('No detail page for this review yet.')}
                    className="flex w-full flex-col items-start gap-4 text-left"
                  >
                    {content}
                  </button>
                )}
                {index < PAST_REVIEWS.length - 1 && <div className="h-px w-full bg-[#dadfd4]" />}
              </div>
            )
          })}
        </div>

        <div className="flex w-full flex-col items-start gap-4 rounded-[14px] border border-[#dadfd4] bg-cream p-6 lg:w-[370px] lg:shrink-0">
          <p className="w-full text-[11px] font-bold tracking-[1.12px] text-brand">YOUR REVIEW RECORD</p>
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Keep track of past jobs</p>
          <p className="w-full text-[13px] leading-[18px] text-brand-muted">
            Your submitted reviews stay in your account, alongside the original job and artisan details.
          </p>
          <Button variant="outline" className="w-full justify-center" onClick={() => navigate('/jobs')}>
            View my jobs
          </Button>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
