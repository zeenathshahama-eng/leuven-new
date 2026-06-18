import SectionLabel from '@/components/SectionLabel'
import ScrollReveal from '@/components/ScrollReveal'

export default function MissionSection() {
  return (
    <section id="mission" className="section-padding bg-deep-black">
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column - Text */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <ScrollReveal direction="up" distance={30}>
              <SectionLabel text="Our Mission" />
            </ScrollReveal>

            <ScrollReveal direction="left" distance={60} delay={0.1}>
              <h2 className="heading-2 mt-8 mb-8">
                Delivering Quality FMCG Products to Modern Markets
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={0.2}>
              <p className="body">
                Leuven International is built to serve the fast-moving needs of the food
                and beverage industry. From frozen foods and chilled products to dry
                groceries, beverages, snacks, and essential food items, we provide
                dependable supply solutions for businesses that require consistency,
                quality, and timely delivery.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" distance={20} delay={0.3}>
              <p className="body mt-6">
                With a professional approach to sourcing, logistics, and customer
                service, Leuven International supports retailers, wholesalers,
                restaurants, hotels, catering businesses, and foodservice operators
                with products that meet market demand and quality expectations.
              </p>
            </ScrollReveal>
          </div>

          {/* Center & Right Columns - Image Diptych */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <ScrollReveal direction="up" distance={40} delay={0.1} className="h-full">
              <div className="relative h-[400px] lg:h-full rounded-lg overflow-hidden">
                <img
                  src="./assets/mission-food.jpg"
                  alt="Premium food products - cheeses, bread, and fresh fruits"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" distance={40} delay={0.2} className="h-full hidden lg:block">
              <div className="relative h-full rounded-lg overflow-hidden">
                <img
                  src="./assets/mission-food.jpg"
                  alt="Premium food products - detail view"
                  className="w-full h-full object-cover object-right"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
