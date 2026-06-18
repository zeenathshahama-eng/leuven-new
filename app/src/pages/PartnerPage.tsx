import { Link } from 'react-router-dom'
import { ArrowRight, Building2, ShoppingCart, Utensils, Factory } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const partnerTypes = [
  {
    icon: Factory,
    title: 'For Brands & Suppliers',
    description:
      'We help FMCG brands explore distribution opportunities and connect with business customers in Qatar.',
    cta: 'Contact Our Team',
  },
  {
    icon: ShoppingCart,
    title: 'For Retailers & Wholesalers',
    description:
      'We provide access to quality food and beverage products for retail shelves, wholesale supply, and business resale.',
    cta: 'Explore Products',
  },
  {
    icon: Utensils,
    title: 'For Hotels, Restaurants & Caterers',
    description:
      'We support foodservice businesses with suitable product categories, bulk supply options, and responsive communication.',
    cta: 'Get In Touch',
  },
  {
    icon: Building2,
    title: 'For Trading Companies',
    description:
      'Partner with us for reliable FMCG supply coordination and professional trade connections across Qatar.',
    cta: 'Start a Partnership',
  },
]

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Partnership" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">
              Partner With Leuven International
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-16">
              Leuven International welcomes partnerships with FMCG brands, food
              manufacturers, beverage companies, exporters, wholesalers, and
              business buyers. Whether you are looking to distribute your brand in
              Qatar or source reliable FMCG products for your business, our team is
              ready to support your requirements.
            </p>
          </ScrollReveal>

          {/* Partner Types Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <ScrollReveal
                  key={type.title}
                  direction="up"
                  distance={40}
                  delay={0.1 * index}
                >
                  <div className="bg-rich-black rounded-xl p-8 md:p-10 h-full flex flex-col hover:border-gold/30 border border-transparent transition-all duration-300 group">
                    <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-gold" strokeWidth={1.5} />
                    </div>
                    <h3 className="heading-4 mb-4">{type.title}</h3>
                    <p className="body-small flex-1">{type.description}</p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-gold font-body text-[14px] font-medium uppercase tracking-[0.05em] mt-6 hover:text-white transition-colors duration-300"
                    >
                      {type.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          {/* Why Partner CTA */}
          <ScrollReveal direction="up" distance={40} delay={0.3}>
            <div
              className="mt-16 rounded-xl p-8 md:p-12 text-center"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(200,183,122,0.08) 0%, rgba(18,18,18,1) 70%)',
              }}
            >
              <h2 className="heading-3 mb-4">
                Ready to Start a Business Partnership?
              </h2>
              <p className="body max-w-[600px] mx-auto mb-8">
                Contact our team today to discuss how Leuven International can
                support your FMCG distribution and supply needs in Qatar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-gold inline-flex justify-center">
                  Start a Business Inquiry
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <a
                  href="tel:+97444448888"
                  className="btn-primary inline-flex justify-center"
                >
                  Contact Our Sales Team
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
