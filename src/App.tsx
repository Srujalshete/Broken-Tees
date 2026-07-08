import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Packages from './pages/Packages'
import Events from './pages/Events'
import Gallery from './pages/Gallery'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import Booking from './pages/Booking'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'

// Scroll restoration component on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <BrowserRouter>
      {/* 1. Immersive Loader */}
      <Loader onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <SmoothScroll>
          <div className="flex flex-col min-h-screen relative bg-[#080808]">
            {/* Custom Mouse Follower */}
            <CustomCursor />

            {/* Navigation Bar */}
            <Navbar />

            {/* Scroll Position Reset */}
            <ScrollToTop />

            {/* Page Routes */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/events" element={<Events />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </SmoothScroll>
      )}
    </BrowserRouter>
  )
}

export default App
