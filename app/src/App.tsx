import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useLenis } from '@/hooks/useLenis'
import Navigation from '@/components/Navigation'
import CustomCursor from '@/components/CustomCursor'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ProductsPage from '@/pages/ProductsPage'
import BrandsPage from '@/pages/BrandsPage'
import DistributionPage from '@/pages/DistributionPage'
import QualityPage from '@/pages/QualityPage'
import ContactPage from '@/pages/ContactPage'
import PartnerPage from '@/pages/PartnerPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  useLenis()

  return (
    <div className="relative">
      <CustomCursor />
      <Navigation />
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/distribution" element={<DistributionPage />} />
          <Route path="/quality" element={<QualityPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/partner" element={<PartnerPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
