import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const contactInfo = [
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
    label: 'Location',
    value: 'Floor 1, Ibn Muslem, Doha, Qatar',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Sunday – Thursday: 8:00 AM – 5:00 PM',
    href: '#',
  },
]

const businessTypes = [
  'Retailer',
  'Wholesaler',
  'Restaurant',
  'Hotel',
  'Catering Company',
  'Foodservice Operator',
  'Brand / Supplier',
  'Other',
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    businessType: '',
    productInterest: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will get back to you soon.')
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      businessType: '',
      productInterest: '',
      message: '',
    })
  }

  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="Contact Us" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">Contact Leuven International</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-16">
              Looking for a reliable FMCG food and beverage distribution partner in
              Qatar? Contact Leuven International for product inquiries, wholesale
              supply, brand partnerships, and business distribution opportunities.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info - Left */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="left" distance={40}>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon
                    return (
                      <ScrollReveal
                        key={info.label}
                        direction="left"
                        distance={20}
                        delay={0.1 * index}
                      >
                        <a
                          href={info.href}
                          className="flex items-start gap-4 group"
                        >
                          <div className="w-12 h-12 rounded-full bg-rich-black flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                            <Icon
                              className="w-5 h-5 text-gold"
                              strokeWidth={1.5}
                            />
                          </div>
                          <div>
                            <span className="text-label-small text-warm-gray block mb-1">
                              {info.label}
                            </span>
                            <span className="font-body text-[16px] text-white group-hover:text-gold transition-colors duration-300">
                              {info.value}
                            </span>
                          </div>
                        </a>
                      </ScrollReveal>
                    )
                  })}
                </div>
              </ScrollReveal>

              {/* Quick CTA */}
              <ScrollReveal direction="up" distance={20} delay={0.4}>
                <div className="mt-10 p-6 bg-rich-black rounded-xl">
                  <h3 className="heading-5 mb-3">Start a Conversation</h3>
                  <p className="body-small mb-4">
                    Our team is ready to assist you with your FMCG distribution
                    needs in Qatar.
                  </p>
                  <a href="tel:+97444448888" className="btn-gold inline-flex">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Us Now
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form - Right */}
            <ScrollReveal direction="right" distance={40} delay={0.2}>
              <div className="lg:col-span-3 bg-rich-black rounded-xl p-8 md:p-10">
                <h2 className="heading-4 mb-8">Send an Inquiry</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        required
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="+974 XXXX XXXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Business Type
                      </label>
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                      >
                        <option value="">Select business type</option>
                        {businessTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-label-small text-warm-gray block mb-2">
                        Product Interest
                      </label>
                      <input
                        type="text"
                        name="productInterest"
                        value={formData.productInterest}
                        onChange={handleChange}
                        className="w-full h-12 px-4 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300"
                        placeholder="e.g. Frozen foods, Beverages"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-label-small text-warm-gray block mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-soft-black border border-charcoal rounded-lg text-white font-body text-[15px] focus:border-gold focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <button type="submit" className="btn-gold w-full justify-center">
                    <Send className="w-4 h-4 mr-2" />
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
