import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const supplyTo = [
  'Supermarkets',
  'Hypermarkets',
  'Retail grocery stores',
  'Wholesalers',
  'Distributors',
  'Restaurants',
  'Hotels',
  'Cafeterias',
  'Catering companies',
  'Cloud kitchens',
  'Foodservice operators',
  'Trading companies',
]

const strengths = [
  'Wide FMCG product range',
  'Frozen, chilled, and dry product supply',
  'Competitive business pricing',
  'Reliable sourcing network',
  'Responsive customer support',
  'Bulk order capability',
  'Retail and foodservice supply focus',
  'Professional coordination from inquiry to delivery',
]

export default function DistributionPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Distribution" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">
              Reliable FMCG Distribution for Business Customers
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-16">
              Leuven International provides B2B distribution solutions for
              businesses that depend on consistent food and beverage supply. We
              serve a wide range of customers across Qatar's FMCG, hospitality,
              retail, and foodservice sectors.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* We Supply To */}
            <ScrollReveal direction="left" distance={40}>
              <div className="bg-rich-black rounded-xl p-8 md:p-10">
                <h2 className="heading-3 mb-8">We Supply To</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {supplyTo.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 py-2"
                    >
                      <span className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold font-body text-[11px] font-bold">
                        {index + 1}
                      </span>
                      <span className="font-body text-[15px] text-off-white">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Distribution Strengths */}
            <ScrollReveal direction="right" distance={40}>
              <div className="bg-rich-black rounded-xl p-8 md:p-10">
                <h2 className="heading-3 mb-8">Our Distribution Strengths</h2>
                <ul className="space-y-4">
                  {strengths.map((strength) => (
                    <li
                      key={strength}
                      className="flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="font-body text-[16px] text-off-white">
                        {strength}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
