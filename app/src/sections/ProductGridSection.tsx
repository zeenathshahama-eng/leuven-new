import { ArrowRight } from 'lucide-react'
import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'

const products = [
  {
    title: 'Frozen Foods',
    description:
      'From frozen vegetables and fruits to ready-to-cook meals, meat, poultry, and seafood — quality preserved at peak freshness.',
    image: './assets/product-frozen.jpg',
  },
  {
    title: 'Chilled Products',
    description:
      'Fresh dairy, cheeses, yogurts, creams, and chilled beverages — maintaining the cold chain from source to shelf.',
    image: './assets/product-chilled.jpg',
  },
  {
    title: 'Dry Foods & Groceries',
    description:
      'Essential pantry staples — rice, flour, pulses, pasta, cereals, spices, sauces, and canned goods for every kitchen.',
    image: './assets/product-dry.jpg',
  },
]

export default function ProductGridSection() {
  return (
    <section id="products" className="section-padding bg-deep-black">
      <div className="content-container">
        {/* Section Header */}
        <ScrollReveal direction="up" distance={30}>
          <SectionLabel text="What We Offer" />
        </ScrollReveal>
        <ScrollReveal direction="up" distance={30} delay={0.1}>
          <h2 className="heading-2 mt-4 mb-12 md:mb-16">
            Our Premium Product Categories
          </h2>
        </ScrollReveal>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product, index) => (
            <ScrollReveal
              key={product.title}
              direction="up"
              distance={60}
              delay={0.15 * index}
            >
              <div className="group relative h-[400px] md:h-[500px] lg:h-[600px] bg-rich-black rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-400 shadow-card hover:shadow-card-hover">
                {/* Background Image - Hidden by default, revealed on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.3) 100%)',
                    }}
                  />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 z-[2]">
                  <h3 className="heading-4 mb-3">{product.title}</h3>
                  <p className="body-small max-w-[300px] mb-4">
                    {product.description}
                  </p>
                  <ArrowRight
                    className="w-6 h-6 text-white/60 group-hover:text-gold group-hover:translate-x-2 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
