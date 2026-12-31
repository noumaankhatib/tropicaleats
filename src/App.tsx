import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { BagDrawer, Footer, Header, MenuOverlay, Toaster } from './components/Chrome'
import { StoreProvider } from './lib/store'
import { Bag, OrderConfirmed } from './pages/Bag'
import { Farm } from './pages/Farm'
import { Home } from './pages/Home'
import { Gifting, Partner } from './pages/Info'
import { NotFound } from './pages/NotFound'
import { ProductPage } from './pages/Product'
import { Shop } from './pages/Shop'
import { Visit } from './pages/Visit'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function Shell() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollToTop />
      <a href="#main" className="sr-only z-[70] rounded-control bg-wine px-5 py-3 text-on-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Header overlay={pathname === '/'} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="shop/:slug" element={<ProductPage />} />
          <Route path="our-story" element={<Farm />} />
          <Route path="farm" element={<Navigate to="/our-story" replace />} />
          <Route path="visit" element={<Visit />} />
          <Route path="partner" element={<Partner />} />
          <Route path="gifting" element={<Gifting />} />
          <Route path="bag" element={<Bag />} />
          <Route path="order/:reference" element={<OrderConfirmed />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MenuOverlay />
      <BagDrawer />
      <Toaster />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <Shell />
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}
