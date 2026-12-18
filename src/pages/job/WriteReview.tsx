import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AccountFlowLayout from '../../components/AccountFlowLayout'
import Button from '../../components/Button'

const RATING_OPTIONS = [1, 2, 3, 4, 5]
const DEFAULT_REVIEW_TEXT = 'Tunde explained what needed replacing and checked the tap for leaks before leaving.'

export default function WriteReview() {
  const navigate = useNavigate()
  const [rating, setRating] = useState(5)
  const [reviewText, setReviewText] = useState(DEFAULT_REVIEW_TEXT)

  return (
    <AccountFlowLayout
      active="jobs"
      backTo="/job/paid-out"
      backLabel="Back to completed job"
      steps={[
        { label: 'Chat', state: 'done' },
        { label: 'Consultation', state: 'done' },
        { label: 'Quote', state: 'done' },
        { label: 'Materials', state: 'done' },
        { label: 'Payment', state: 'done' },
        { label: '06  Job', state: 'active' },
      ]}
    >
      <div className="flex w-full flex-col gap-[6px]">
        <p className="text-[11px] font-bold tracking-[1.1px] text-brand">JOB ON-1042 / CUSTOMER REVIEW</p>
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-[-1.2px] text-[#192a20] md:text-[42px] md:leading-[56px]">
          How did the repair go?
        </h1>
        <p className="text-[16px] leading-[22px] text-brand-muted">
          Your payment has already been released. Leaving a review is optional.
        </p>
      </div>

      <div className="flex w-full flex-col items-start gap-6 lg:flex-row">
        <div className="flex w-full flex-1 flex-col items-start gap-[14px] rounded-[10px] border border-[#dadfd4] bg-cream px-[18px] py-4">
          <p className="w-full text-[22px] font-bold leading-[30px] text-[#192a20]">Kitchen tap repair · Tunde Adeyemi</p>

          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">Rating</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">{`Sample rating: ${rating} out of 5`}</p>
          </div>

          <div className="flex w-full items-start gap-2">
            {RATING_OPTIONS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-pressed={rating === value}
                className={`flex-1 rounded-[10px] px-2.5 py-2 text-center text-[14px] font-bold leading-[19px] transition-colors ${
                  rating === value ? 'bg-brand text-cream' : 'bg-[#e9e5fc] text-[#192a20] hover:brightness-95'
                }`}
              >
                {value} ★
              </button>
            ))}
          </div>

          <label className="flex w-full flex-col gap-1">
            <span className="text-[14px] font-bold leading-[19px] text-[#192a20]">What would you like others to know?</span>
          </label>
          <textarea
            value={reviewText}
            onChange={(event) => setReviewText(event.target.value)}
            rows={3}
            className="w-full resize-none rounded-[10px] border border-[#dadfd4] bg-[#fcfaf7] px-[13px] py-[15px] text-[14px] leading-[19px] text-brand-muted outline-none focus:border-brand"
          />

          <Button variant="dark" className="justify-center" onClick={() => navigate('/reviews')}>
            Submit review
          </Button>

          <Link
            to="/jobs"
            className="flex w-full items-center justify-center rounded-[10px] border border-[#dadfd4] bg-cream px-[13px] py-[11px] text-[14px] font-bold text-brand"
          >
            Skip and return to my jobs
          </Link>
        </div>

        <div className="flex w-full flex-1 flex-col items-start gap-[10px] rounded-[10px] border border-[#dadfd4] bg-cream px-[18px] py-4">
          <p className="w-full text-[23px] font-bold leading-[31px] text-[#192a20]">Where your review goes</p>
          <div className="flex w-full flex-col gap-1">
            <p className="w-full text-[15px] font-bold leading-[21px] text-[#192a20]">My past reviews</p>
            <p className="w-full text-[14px] leading-[19px] text-brand-muted">
              After submitting, you can find it with the job, artisan, and date.
            </p>
          </div>
        </div>
      </div>
    </AccountFlowLayout>
  )
}
