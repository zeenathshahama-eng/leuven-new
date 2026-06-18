import { useRef, useState, useEffect } from 'react'
import CountUp from 'react-countup'
import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'

const stats = [
  {
    image: './assets/stat-doha.jpg',
    number: 500,
    suffix: '+',
    label: 'Products Distributed',
    description:
      'A comprehensive portfolio spanning frozen, chilled, dry, and beverage categories.',
  },
  {
    image: './assets/stat-lusail.jpg',
    number: 50,
    suffix: '+',
    label: 'Brand Partners',
    description:
      'Collaborating with leading FMCG brands from across the globe.',
  },
  {
    image: './assets/stat-westbay.jpg',
    number: 1000,
    suffix: '+',
    label: 'Business Customers',
    description:
      'Serving retailers, wholesalers, hotels, restaurants, and foodservice operators.',
  },
]

const partners = [
  'Al Meera Consumer Goods',
  'Lulu Hypermarket',
  'Carrefour Qatar',
  'Monoprix Qatar',
  'Spar Qatar',
  'Family Food Centre',
]

const carouselImages = [
  './assets/product-frozen.jpg',
  './assets/product-chilled.jpg',
  './assets/product-dry.jpg',
  './assets/pownty-frozen.jpg',
  './assets/pownty-snacks.jpg',
  './assets/pownty-beverages.jpg',
]

export default function StatsSection() {
  const [startCount, setStartCount] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding bg-deep-black">
      <div className="content-container">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-10">
          {stats.map((stat, index) => (
            <ScrollReveal
              key={stat.label}
              direction="up"
              distance={40}
              delay={0.15 * index}
            >
              <div className="text-center md:text-left">
                <div className="w-[160px] h-[160px] md:w-[200px] md:h-[200px] mx-auto md:mx-0 rounded-full overflow-hidden border-2 border-charcoal">
                  <img
                    src={stat.image}
                    alt={stat.label}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-6">
                  <span className="font-display text-[56px] md:text-[70px] font-normal text-white leading-none">
                    {startCount ? (
                      <CountUp
                        end={stat.number}
                        duration={2}
                        delay={0.2 * index}
                        separator=","
                      />
                    ) : (
                      '0'
                    )}
                    {stat.suffix}
                  </span>
                </div>
                <p className="font-body text-[16px] text-warm-gray mt-2">
                  {stat.label}
                </p>
                <p className="font-body text-[14px] text-light-gray mt-2">
                  {stat.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-charcoal my-16 md:my-20" />

        {/* Trusted Distributors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Rotating Image Carousel */}
          <ScrollReveal direction="up" distance={40}>
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mx-auto">
              {/* Center Logo */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-20 h-20 bg-rich-black rounded-full flex items-center justify-center border border-charcoal">
                  <svg width="32" height="32" viewBox="0 0 36 36" fill="none" className="text-gold">
                    <path d="M18 2L32 10V26L18 34L4 26V10L18 2Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    <path d="M18 8C18 8 14 12 14 16C14 18.5 15.5 20 18 20C20.5 20 22 18.5 22 16C22 12 18 8 18 8Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
                  </svg>
                </div>
              </div>

              {/* Orbiting Images */}
              <div className="absolute inset-0 animate-rotate-slow">
                {carouselImages.map((img, i) => {
                  const angle = (360 / carouselImages.length) * i
                  const radius = 140 // md: 180
                  const rad = (angle * Math.PI) / 180
                  const x = Math.cos(rad) * radius
                  const y = Math.sin(rad) * radius

                  return (
                    <div
                      key={i}
                      className="absolute w-[70px] h-[70px] md:w-[90px] md:h-[90px] rounded-full overflow-hidden border-2 border-charcoal shadow-lg"
                      style={{
                        left: `calc(50% + ${x}px - 35px)`,
                        top: `calc(50% + ${y}px - 35px)`,
                      }}
                    >
                      <img
                        src={img}
                        alt={`Partner ${i + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Partner List */}
          <div>
            <ScrollReveal direction="up" distance={30}>
              <SectionLabel text="Our Network" />
            </ScrollReveal>
            <ScrollReveal direction="up" distance={30} delay={0.1}>
              <h2 className="heading-2 mt-4 mb-8">
                Trusted Distributors Across Qatar
              </h2>
            </ScrollReveal>
            <div className="flex flex-col gap-4">
              {partners.map((partner, index) => (
                <ScrollReveal
                  key={partner}
                  direction="left"
                  distance={30}
                  delay={0.05 * index}
                >
                  <div className="group flex items-center gap-4 py-3 border-b border-charcoal/50 cursor-pointer">
                    <span className="w-8 h-8 rounded-full bg-rich-black flex items-center justify-center font-body text-[12px] text-gold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-body text-[18px] text-off-white group-hover:text-gold transition-colors duration-300">
                      {partner}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Text Marquee */}
      <div className="mt-16 md:mt-24 overflow-hidden h-[120px] md:h-[200px] flex items-center">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-display text-[60px] md:text-[120px] font-normal text-charcoal/50 mx-4 select-none"
            >
              LEUVEN INTERNATIONAL — PREMIUM FMCG DISTRIBUTION — QUALITY
              PRODUCTS — RELIABLE PARTNER —&nbsp;
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
