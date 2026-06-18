import { Link } from 'react-router-dom'
import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'

const brandImages = [
  { src: './assets/pownty-frozen.jpg', alt: 'POWNTY frozen pastry products' },
  { src: './assets/pownty-dry.jpg', alt: 'POWNTY dry food products' },
  { src: './assets/pownty-snacks.jpg', alt: 'POWNTY snack products' },
  { src: './assets/pownty-beverages.jpg', alt: 'POWNTY beverage products' },
]

export default function FeaturedBrandSection() {
  return (
    <section className="section-padding bg-deep-black relative overflow-hidden">
      {/* Dot Grid Background */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #2c2c2c 2px, transparent 2px)`,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="content-container relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Brand Story */}
          <div>
            <ScrollReveal direction="left" distance={40}>
              <SectionLabel text="Featured Brand" color="amber" />
            </ScrollReveal>

            <ScrollReveal direction="left" distance={40} delay={0.1}>
              <h2 className="heading-2 mt-6">POWNTY Food Products</h2>
            </ScrollReveal>

            <ScrollReveal direction="left" distance={40} delay={0.2}>
              <p className="body mt-6">
                Leuven International is proud to partner with POWNTY, a trusted name
                in quality food manufacturing. POWNTY's diverse product range — from
                frozen specialties to dry food essentials — exemplifies the premium
                quality standards that Leuven International delivers to Qatar's most
                demanding retailers and foodservice operators. Together, we bring
                exceptional food products to tables across the nation.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={0.3}>
              <Link to="/contact" className="btn-gold mt-10 inline-flex">
                Explore POWNTY Products
              </Link>
            </ScrollReveal>
          </div>

          {/* Right Column - Image Grid */}
          <ScrollReveal direction="right" distance={40} delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {brandImages.map((img, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden group"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
