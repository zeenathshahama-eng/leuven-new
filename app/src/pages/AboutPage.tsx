import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const values = [
  {
    title: 'Quality First',
    description:
      'Every product in our portfolio meets stringent quality standards, ensuring our partners and customers receive only the best.',
  },
  {
    title: 'Reliable Distribution',
    description:
      'Our logistics network is designed for consistency, ensuring products reach their destination on time, every time.',
  },
  {
    title: 'Customer Partnership',
    description:
      'We view every client relationship as a long-term partnership, investing in mutual growth and shared success.',
  },
  {
    title: 'Market Expertise',
    description:
      'Deep knowledge of Qatar\'s retail and foodservice landscape allows us to provide valuable insights and tailored solutions.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      {/* Hero */}
      <section className="section-padding pb-8">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="About Us" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-8">About Leuven International</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="body-large mb-6">
                  Leuven International Trading W.L.L is a Qatar-based FMCG trading
                  and distribution company focused on supplying quality food and
                  beverage products to B2B customers across retail, wholesale, and
                  foodservice sectors.
                </p>
                <p className="body mb-6">
                  Our company was established with a clear mission: to become a
                  trusted supply partner for businesses that require reliable access
                  to high-demand FMCG products. We work with selected brands,
                  suppliers, and distribution partners to deliver frozen, chilled,
                  dry, and packaged food products with professionalism and care.
                </p>
                <p className="body">
                  We understand that the FMCG industry depends on trust, speed,
                  consistency, and product quality. That is why our operations are
                  built around reliable sourcing, responsive customer support,
                  competitive pricing, and efficient delivery coordination.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden">
                <img
                  src="./assets/mission-food.jpg"
                  alt="Leuven International - quality food products"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding">
        <div className="content-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ScrollReveal direction="left" distance={40}>
              <div className="bg-rich-black rounded-xl p-8 md:p-10">
                <SectionLabel text="Our Vision" />
                <p className="body mt-6">
                  To become one of Qatar's trusted FMCG distribution partners,
                  recognized for quality products, reliable supply, professional
                  service, and long-term business relationships.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" distance={40}>
              <div className="bg-rich-black rounded-xl p-8 md:p-10">
                <SectionLabel text="Our Mission" />
                <ul className="space-y-4 mt-6">
                  <li className="body flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                    Supply high-quality food and beverage products to retailers,
                    wholesalers, supermarkets, hotels, restaurants, catering
                    companies, and foodservice operators.
                  </li>
                  <li className="body flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                    Build strong partnerships with reputable FMCG brands and
                    suppliers.
                  </li>
                  <li className="body flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                    Deliver reliable sourcing, competitive pricing, and consistent
                    customer support.
                  </li>
                  <li className="body flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                    Contribute to the growth of Qatar's food and beverage supply
                    chain through professional and ethical business practices.
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Our Values" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.1}>
            <h2 className="heading-2 mt-4 mb-12">What Drives Us</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <ScrollReveal
                key={value.title}
                direction="up"
                distance={30}
                delay={0.1 * index}
              >
                <div className="bg-rich-black rounded-xl p-8 hover:border-gold/30 border border-transparent transition-colors duration-300">
                  <h3 className="heading-4 mb-4">{value.title}</h3>
                  <p className="body-small">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
