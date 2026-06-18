import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const commitments = [
  {
    title: 'Carefully Selected Products',
    description:
      'Every product and supplier in our network undergoes thorough evaluation to ensure they meet our quality benchmarks.',
  },
  {
    title: 'Food Safety Focus',
    description:
      'Product reliability and food safety are at the core of our operations, from sourcing through to delivery.',
  },
  {
    title: 'Proper Handling',
    description:
      'We maintain appropriate handling protocols for frozen, chilled, and dry products to preserve quality throughout the supply chain.',
  },
  {
    title: 'Consistent Supply',
    description:
      'Business customers can depend on us for reliable, uninterrupted product availability.',
  },
  {
    title: 'Transparent Communication',
    description:
      'We maintain open, honest communication with all our partners throughout every stage of our business relationship.',
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Long-term customer satisfaction is our priority, driving continuous improvement in all aspects of our service.',
  },
]

export default function QualityPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Quality & Safety" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">
              Quality, Safety & Trust in Every Supply
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-6">
              In the food and beverage industry, quality and safety are essential.
              Leuven International is committed to sourcing and supplying products
              with careful attention to quality standards, proper handling, and
              customer requirements.
            </p>
            <p className="body max-w-[700px] mb-16">
              Our approach focuses on dependable supply, product integrity, and
              professional business practices.
            </p>
          </ScrollReveal>

          {/* Quality Commitment Grid */}
          <ScrollReveal direction="up" distance={30}>
            <h2 className="heading-3 mb-8">Our Quality Commitment</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {commitments.map((item, index) => (
              <ScrollReveal
                key={item.title}
                direction="up"
                distance={30}
                delay={0.08 * index}
              >
                <div className="bg-rich-black rounded-xl p-8 h-full hover:border-gold/30 border border-transparent transition-colors duration-300">
                  <span className="font-display text-[48px] text-gold/20 leading-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="heading-4 mt-4 mb-3">{item.title}</h3>
                  <p className="body-small">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* B2B Reliability */}
          <ScrollReveal direction="up" distance={40} delay={0.3}>
            <div
              className="mt-16 rounded-xl p-8 md:p-12 text-center"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(200,183,122,0.08) 0%, rgba(18,18,18,1) 70%)',
              }}
            >
              <h2 className="heading-3 mb-4">Built for B2B Reliability</h2>
              <p className="body max-w-[700px] mx-auto">
                We understand the importance of timely supply for retailers,
                restaurants, hotels, and foodservice operators. Our team works to
                ensure that customers receive the right products, at the right time,
                with the right level of support.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
