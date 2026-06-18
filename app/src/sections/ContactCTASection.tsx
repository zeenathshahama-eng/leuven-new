import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'
import Footer from '@/components/Footer'

const contactDetails = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+974 4444 8888',
    href: 'tel:+97444448888',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@leuven.qa',
    href: 'mailto:info@leuven.qa',
  },
  {
    icon: MapPin,
    label: 'Address',
    value:
      'Leuven International W.L.L, Barwa Village, Building 25, Street 330, Zone 51, Doha, Qatar',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Sunday – Thursday: 8:00 AM – 5:00 PM',
    href: '#',
  },
]

export default function ContactCTASection() {
  return (
    <section id="contact" className="section-padding bg-deep-black">
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Circular Image with Hexagon */}
          <ScrollReveal direction="up" distance={40}>
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] lg:w-[500px] lg:h-[500px] mx-auto">
              {/* Hexagon Frame */}
              <div className="absolute inset-[-15px] md:inset-[-20px] animate-rotate-slow pointer-events-none">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  style={{ transform: 'rotate(15deg)' }}
                >
                  <polygon
                    points="50,2 95,27.5 95,72.5 50,98 5,72.5 5,27.5"
                    fill="none"
                    stroke="rgba(200,183,122,0.3)"
                    strokeWidth="0.5"
                  />
                </svg>
              </div>

              {/* Circular Image */}
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-charcoal">
                <img
                  src="./assets/contact-charcuterie.jpg"
                  alt="Premium charcuterie board"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column - Contact Info */}
          <div>
            <ScrollReveal direction="right" distance={40}>
              <SectionLabel text="Get In Touch" />
            </ScrollReveal>

            <ScrollReveal direction="right" distance={40} delay={0.1}>
              <h2 className="heading-2 mt-6">
                Let's Build Something Great Together
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right" distance={40} delay={0.2}>
              <p className="body mt-6">
                Whether you're a brand seeking distribution in Qatar, a retailer
                looking for quality products, or a business exploring partnership
                opportunities — we'd love to hear from you.
              </p>
            </ScrollReveal>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {contactDetails.map((detail, index) => {
                const Icon = detail.icon
                return (
                  <ScrollReveal
                    key={detail.label}
                    direction="up"
                    distance={20}
                    delay={0.1 * index + 0.3}
                  >
                    <a
                      href={detail.href}
                      className="group block"
                    >
                      <div className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                        <div>
                          <span className="text-label-small text-warm-gray block mb-1">
                            {detail.label}
                          </span>
                          <span className="font-body text-[16px] text-white group-hover:text-gold transition-colors duration-300">
                            {detail.value}
                          </span>
                        </div>
                      </div>
                    </a>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  )
}
