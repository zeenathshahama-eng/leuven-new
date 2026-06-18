import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'
import SectionLabel from '@/components/SectionLabel'

const categories = [
  {
    title: 'Frozen Foods',
    description:
      'We provide frozen food products suitable for supermarkets, restaurants, hotels, catering operations, and foodservice businesses.',
    items: [
      'Frozen vegetables',
      'Frozen fruits',
      'Frozen snacks',
      'Frozen ready-to-cook items',
      'Frozen meat and poultry products',
      'Frozen seafood products',
      'Frozen bakery items',
      'Frozen convenience foods',
    ],
    image: './assets/product-frozen.jpg',
  },
  {
    title: 'Chilled Products',
    description:
      'Our chilled product range supports businesses that require freshness, proper handling, and reliable supply.',
    items: [
      'Dairy products',
      'Cheese products',
      'Butter and margarine',
      'Yogurt and cream products',
      'Chilled beverages',
      'Fresh and chilled food items',
      'Ready-to-eat chilled products',
    ],
    image: './assets/product-chilled.jpg',
  },
  {
    title: 'Dry Foods & Groceries',
    description:
      'We supply essential dry food products for everyday retail and foodservice demand.',
    items: [
      'Rice',
      'Flour',
      'Sugar',
      'Pulses and lentils',
      'Pasta and noodles',
      'Cereals',
      'Spices and seasonings',
      'Sauces and condiments',
      'Canned foods',
      'Packaged dry goods',
    ],
    image: './assets/product-dry.jpg',
  },
  {
    title: 'Beverages',
    description:
      'Leuven International supports the supply of fast-moving beverage products for retail, hospitality, and foodservice businesses.',
    items: [
      'Juices',
      'Soft drinks',
      'Flavored drinks',
      'Bottled water',
      'Energy drinks',
      'Dairy-based drinks',
      'Specialty beverages',
    ],
    image: './assets/pownty-beverages.jpg',
  },
  {
    title: 'Snacks & Confectionery',
    description:
      'We distribute fast-moving snack and confectionery products for modern trade, traditional retail, and wholesale customers.',
    items: [
      'Chips and savory snacks',
      'Biscuits',
      'Chocolates',
      'Candies',
      'Nuts and dried fruits',
      'Packaged sweets',
      'Impulse retail products',
    ],
    image: './assets/pownty-snacks.jpg',
  },
  {
    title: 'Cooking Essentials',
    description:
      'We supply daily-use cooking and kitchen essentials for supermarkets, groceries, restaurants, hotels, and catering companies.',
    items: [
      'Cooking oil',
      'Ghee',
      'Sauces',
      'Spices',
      'Seasoning mixes',
      'Canned ingredients',
      'Foodservice cooking ingredients',
      'Bulk kitchen essentials',
    ],
    image: './assets/hero-fallback.jpg',
  },
  {
    title: 'Meat, Poultry & Seafood',
    description:
      'We work to supply selected meat, poultry, and seafood products suitable for retail and foodservice operations.',
    items: [
      'Frozen chicken',
      'Frozen meat',
      'Processed meat products',
      'Seafood products',
      'Ready-to-cook protein products',
      'Bulk foodservice packs',
    ],
    image: './assets/mission-food.jpg',
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-deep-black pt-24">
      <section className="section-padding">
        <div className="content-container">
          <ScrollReveal direction="up" distance={30}>
            <SectionLabel text="What We Offer" />
          </ScrollReveal>
          <ScrollReveal direction="up" distance={40} delay={0.1}>
            <h1 className="heading-1 mt-6 mb-6">Our Product Categories</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" distance={30} delay={0.2}>
            <p className="body-large max-w-[700px] mb-16">
              Leuven International supplies a wide range of FMCG food and beverage
              products designed for retail, wholesale, hospitality, and foodservice
              markets.
            </p>
          </ScrollReveal>

          <div className="space-y-8">
            {categories.map((category, index) => (
              <ScrollReveal
                key={category.title}
                direction="up"
                distance={40}
                delay={0.05 * index}
              >
                <div className="bg-rich-black rounded-xl overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    <div className="lg:col-span-1 h-[250px] lg:h-auto">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="lg:col-span-2 p-8 md:p-10">
                      <h2 className="heading-3 mb-4">{category.title}</h2>
                      <p className="body-small mb-6">{category.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {category.items.map((item) => (
                          <span
                            key={item}
                            className="inline-block px-3 py-1.5 bg-soft-black rounded-full text-[13px] text-off-white/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-gold font-body text-[14px] font-medium uppercase tracking-[0.05em] hover:text-white transition-colors duration-300"
                      >
                        Inquire Now
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
