import ScrollReveal from '@/components/ScrollReveal'

// Using partner names as text logos since we don't have actual logo images
const partners = [
  'Al Meera',
  'Lulu Hypermarket',
  'Carrefour',
  'Monoprix',
  'Spar',
  'Family Food Centre',
  'Qatar National Hotels',
  'Al Sraiya Hospitality',
]

export default function PartnerLogosSection() {
  return (
    <section className="w-full py-16 md:py-20 border-t border-b border-charcoal bg-deep-black overflow-hidden">
      <div className="content-container">
        <ScrollReveal direction="up" distance={20}>
          <p className="text-center text-label text-warm-gray mb-10">
            Trusted By Leading Businesses Across Qatar
          </p>
        </ScrollReveal>
      </div>

      {/* Logo Carousel */}
      <div className="group relative overflow-hidden">
        <div className="flex animate-scroll-x group-hover:[animation-play-state:paused]">
          {/* First set */}
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex-shrink-0 mx-6 md:mx-10 flex items-center justify-center h-[60px] md:h-[80px] grayscale-hover cursor-pointer"
            >
              <span className="font-display text-[20px] md:text-[28px] text-off-white/70 whitespace-nowrap">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
