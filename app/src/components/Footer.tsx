import { Link } from 'react-router-dom'

const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Products', href: '/products' },
      { label: 'Quality & Safety', href: '/quality' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'Frozen Foods', href: '/products' },
      { label: 'Chilled Products', href: '/products' },
      { label: 'Dry Foods & Groceries', href: '/products' },
      { label: 'Beverages', href: '/products' },
      { label: 'Snacks & Confectionery', href: '/products' },
    ],
  },
  {
    title: 'Distribution',
    links: [
      { label: 'Retail Supply', href: '/distribution' },
      { label: 'Wholesale', href: '/distribution' },
      { label: 'Foodservice', href: '/distribution' },
      { label: 'Hotel & Hospitality', href: '/distribution' },
      { label: 'Catering', href: '/distribution' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Partner With Us', href: '/partner' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Instagram', href: '#' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="w-full border-t border-charcoal pt-10 mt-16">
      <div className="content-container px-5 md:px-10 lg:px-20">
        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-body text-[14px] font-bold uppercase tracking-[0.05em] text-white mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="font-body text-[14px] text-warm-gray hover:text-gold transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-10 pt-6 border-t border-charcoal pb-8">
          <p className="font-body text-[12px] text-warm-gray">
            &copy; 2025 Leuven International Trading W.L.L. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              to="#"
              className="font-body text-[12px] text-warm-gray hover:text-gold transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <span className="text-warm-gray">|</span>
            <Link
              to="#"
              className="font-body text-[12px] text-warm-gray hover:text-gold transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
