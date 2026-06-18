import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const brandProducts = [
  { src: './assets/pownty-frozen.jpg', alt: 'Frozen pastry products' },
  { src: './assets/pownty-dry.jpg', alt: 'Dry food products' },
  { src: './assets/pownty-snacks.jpg', alt: 'Snack products' },
  { src: './assets/pownty-beverages.jpg', alt: 'Beverage products' },
]

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Our Partners" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">Our Brands & Supply Partners</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-16">
              Leuven International works with selected FMCG brands and suppliers to
              bring quality food and beverage products to the Qatar market and
              beyond.
            </p>
          </ScrollReveal>

          {/* Featured Brand - POWNTY */}
          <div className="bg-rich-black rounded-xl overflow-hidden mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <ScrollReveal direction="left" distance={40}>
                  <SectionLabel text="Featured Brand" color="amber" />
                </ScrollReveal>
                <ScrollReveal direction="left" distance={40} delay={0.1}>
                  <h2 className="heading-2 mt-4 mb-6">POWNTY Food Products</h2>
                </ScrollReveal>
                <ScrollReveal direction="left" distance={40} delay={0.2}>
                  <p className="body mb-6">
                    Leuven International is associated with the distribution of
                    selected POWNTY food products, offering quality food solutions
                    for retail, wholesale, and foodservice customers.
                  </p>
                  <p className="body mb-8">
                    Our role is to support market availability, business supply, and
                    customer access through professional FMCG distribution.
                  </p>
                </ScrollReveal>
                <ScrollReveal direction="up" distance={20} delay={0.3}>
                  <Link
                    to="/contact"
                    className="btn-gold inline-flex self-start"
                  >
                    Partner With POWNTY
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </ScrollReveal>
              </div>
              <div className="grid grid-cols-2 gap-2 p-4">
                {brandProducts.map((img, index) => (
                  <ScrollReveal
                    key={index}
                    direction="right"
                    distance={30}
                    delay={0.1 * index}
                  >
                    <div className="aspect-square rounded-lg overflow-hidden">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-400"
                        loading="lazy"
                      />
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>

          {/* Partner With Leuven */}
          <ScrollReveal direction="up" distance={40}>
            <div className="relative overflow-hidden rounded-xl p-8 md:p-12 text-center"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(200,183,122,0.08) 0%, rgba(18,18,18,1) 70%)',
              }}
            >
              <h2 className="heading-3 mb-4">Partner With Leuven</h2>
              <p className="body max-w-[600px] mx-auto mb-8">
                We welcome FMCG brands, manufacturers, suppliers, and business
                partners looking to enter or expand within Qatar and regional
                markets. If you are a food or beverage brand looking for a reliable
                distribution partner, Leuven International can support your market
                growth with professional trade connections and supply coordination.
              </p>
              <Link to="/contact" className="btn-white inline-flex">
                Become a Partner
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
