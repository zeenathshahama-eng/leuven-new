import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Brands', href: '/brands' },
  { label: 'Distribution', href: '/distribution' },
  { label: 'Quality', href: '/quality' },
  { label: 'Partner', href: '/partner' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-deep-black/90 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="content-container flex items-center justify-between h-20 px-5 md:px-10 lg:px-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="text-gold">
              <path
                d="M18 2L32 10V26L18 34L4 26V10L18 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M18 8C18 8 14 12 14 16C14 18.5 15.5 20 18 20C20.5 20 22 18.5 22 16C22 12 18 8 18 8Z"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="none"
              />
              <path
                d="M18 20V26"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <div className="flex flex-col">
              <span className="font-display text-[18px] text-white tracking-wide leading-none">
                LEUVEN
              </span>
              <span className="font-body text-[8px] text-warm-gray tracking-[0.2em] uppercase leading-none">
                INTERNATIONAL
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-body text-[13px] font-medium uppercase tracking-[0.05em] transition-colors duration-300 ${
                  location.pathname === link.href
                    ? 'text-gold'
                    : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-deep-black transition-all duration-500 ${
          mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-end">
            <button
              className="text-white p-2"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-display text-[32px] text-white hover:text-gold transition-colors duration-300 ${
                  location.pathname === link.href ? 'text-gold' : ''
                }`}
                style={{
                  transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms',
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease, color 0.3s ease',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
