import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Grid3X3, Info, Handshake, ArrowRight } from 'lucide-react'

const cards = [
  {
    icon: Grid3X3,
    title: 'Our Products',
    description: 'Explore our diverse range of premium food and beverage products.',
    href: '/products',
  },
  {
    icon: Info,
    title: 'About Us',
    description: 'Learn about our mission, values, and commitment to quality distribution.',
    href: '/about',
  },
  {
    icon: Handshake,
    title: 'Partner With Us',
    description: 'Join our network of brands, distributors, and business partners across Qatar.',
    href: '/partner',
  },
]

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      // 3D Headline entrance
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line')
        tl.from(lines, {
          opacity: 0,
          rotateX: -90,
          y: 50,
          duration: 1.2,
          ease: 'cubic-bezier(0.316, -0.015, 0.018, 1.02)',
          stagger: 0.15,
        })
      }

      // Subtitle entrance
      if (subtitleRef.current) {
        tl.from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.4'
        )
      }

      // Cards entrance
      if (cardsRef.current) {
        const cardElements = cardsRef.current.querySelectorAll('.nav-card')
        tl.from(
          cardElements,
          {
            opacity: 0,
            y: 40,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.1,
          },
          '-=0.3'
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="./assets/hero-fallback.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="./assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.4) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] flex flex-col items-center justify-center flex-1 px-5 md:px-10 lg:px-20 pt-24 pb-8 w-full max-w-content mx-auto">
        {/* Headline Group */}
        <div className="text-center max-w-[800px] mx-auto perspective-1200 flex-1 flex flex-col items-center justify-center">
          <h1
            ref={headlineRef}
            className="heading-hero mb-6"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="headline-line block">Trusted FMCG</span>
            <span className="headline-line block">Distribution Partner</span>
            <span className="headline-line block">in Qatar</span>
          </h1>
          <p
            ref={subtitleRef}
            className="body-large max-w-[600px] mx-auto text-off-white/90"
          >
            Leuven International connects leading FMCG brands with Qatar's retail,
            wholesale, and foodservice markets — delivering quality products with
            reliable distribution and competitive pricing.
          </p>
        </div>

        {/* Navigation Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-auto"
        >
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                to={card.href}
                className="nav-card group relative bg-rich-black rounded-xl p-6 md:p-8 shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-1"
              >
                <Icon className="w-8 h-8 text-gold mb-4" strokeWidth={1.5} />
                <h3 className="font-display text-[24px] text-white mb-2">
                  {card.title}
                </h3>
                <p className="body-small mb-4">{card.description}</p>
                <ArrowRight
                  className="w-5 h-5 text-white/60 group-hover:text-gold group-hover:translate-x-2 transition-all duration-300"
                  strokeWidth={1.5}
                />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
