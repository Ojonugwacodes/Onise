import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import Button from '../components/Button'
import locationIcon from '../assets/home/location-icon.svg'
import heroPhoto from '../assets/home/hero-photo.png'
import badgeIcon1 from '../assets/home/badge-icon-1.svg'
import badgeIcon2 from '../assets/home/badge-icon-2.svg'
import headshot1 from '../assets/home/headshot-1.png'
import headshot2 from '../assets/home/headshot-2.png'
import headshot3 from '../assets/home/headshot-3.png'

export default function MarketplaceHome() {
  return (
    <Layout>
    <section className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-6 py-16 md:grid-cols-[1fr_448px] md:items-end md:py-24">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-8">
          <div className="inline-flex w-fit items-center gap-3 rounded-[10px] bg-gradient-to-b from-[#001d2112] to-[#001d210d] py-1.5 pl-1.5 pr-3.5 backdrop-blur-[1px]">
            <span className="flex items-center gap-2 rounded-[6px] border-2 border-[#001d2126] bg-lavender px-2.5 py-2">
              <img src={locationIcon} alt="" className="size-4" />
              <span className="text-[12px] font-bold tracking-[-0.5px] text-brand-dark">Lagos</span>
            </span>
            <span className="bg-gradient-to-r from-brand-dark to-[#001d2166] bg-clip-text text-[16px] tracking-[-0.5px] text-transparent">
              Artisans you can bet on
            </span>
          </div>

          <h1 className="max-w-[775px] text-[40px] leading-[1.06] tracking-[-2px] text-brand-dark md:text-[64px] md:leading-[68px]">
            Find a trustworthy <span className="underline decoration-solid">Artisan</span>
            <span className="text-[#4a5b50]">l</span>
            <br />
            anywhere in Lagos!
          </h1>

          <p className="max-w-[544px] text-lg text-brand-muted">
            Find verified artisans in Lagos, compare their work, and pay securely.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/neighbourhood">
            <Button variant="primary">Find an Artisan</Button>
          </Link>
          <Link to="/artisan">
            <Button variant="outline">Find a Job</Button>
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          <div className="h-px w-full bg-gradient-to-l from-transparent via-[#001d2133] to-transparent" />
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[headshot1, headshot2, headshot3].map((src, i) => (
                <div
                  key={i}
                  className="-mr-1 size-8 overflow-hidden rounded-full border border-[#e0e0e0]"
                >
                  <img src={src} alt="" className="size-full object-cover" />
                </div>
              ))}
            </div>
            <p className="max-w-[195px] text-[12px] tracking-[-0.32px] text-[#aaa]">
              Many Residents in Lagos trust Onise to find trustworthy Artisans
            </p>
          </div>
        </div>
      </div>

      <div className="relative h-[460px] w-full overflow-hidden rounded-[32px] bg-lavender md:h-[592px] md:w-[448px]">
        <img src={heroPhoto} alt="Plumber in Lagos" className="size-full object-cover" />
        <div className="absolute bottom-6 right-6 flex w-[calc(100%-48px)] max-w-[410px] flex-col items-end gap-2">
          <div className="flex items-center gap-1.5 rounded-[30px] bg-white px-2.5 py-1.5">
            <img src={badgeIcon1} alt="" className="size-4" />
            <span className="text-[16px] font-bold text-[#8d6959]">20 Plumbers available in Ibeju Lekki</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[30px] bg-white px-4 py-1.5">
            <img src={badgeIcon2} alt="" className="size-4" />
            <span className="text-[16px] font-bold text-[#8d6959]">16 Carpentars available at Fadeyi</span>
          </div>
        </div>
      </div>
    </section>
    </Layout>
  )
}
