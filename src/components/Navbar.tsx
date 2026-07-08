import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { FaSun, FaMoon } from 'react-icons/fa'

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  
  // Theme state backed by document class list and localStorage, defaulting to light mode
  const [isLightMode, setIsLightMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      return savedTheme === 'light'
    }
    return true // Default theme is Light Mode
  })
  
  const location = useLocation()

  // Sync theme status on load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'dark') {
      document.documentElement.classList.remove('light-mode')
      setIsLightMode(false)
    } else {
      document.documentElement.classList.add('light-mode')
      setIsLightMode(true)
    }
  }, [])

  const toggleTheme = () => {
    const nextMode = !isLightMode
    setIsLightMode(nextMode)
    if (nextMode) {
      document.documentElement.classList.add('light-mode')
      localStorage.setItem('theme', 'light')
    } else {
      document.documentElement.classList.remove('light-mode')
      localStorage.setItem('theme', 'dark')
    }
  }

  // Track scroll position to adjust navbar backdrop and visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Backdrop blur trigger
      if (currentScrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false)
      } else {
        setVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Packages', path: '/packages' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-4 ${
          scrolled 
            ? 'bg-[#080808]/75 backdrop-blur-md border-b border-white/5 py-3 light-mode:bg-white/75 light-mode:border-black/5' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start select-none">
            <span className="font-heading text-xl md:text-2xl font-extrabold tracking-[0.2em] text-white">
              BROKEN <span className="text-primary text-shadow-sm shadow-primary/30">TEES</span>
            </span>
            <span className="text-[7px] md:text-[8px] tracking-[0.45em] text-white/50 uppercase -mt-0.5">
              Mobile Fun Simulator
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 py-2 hover:text-primary ${
                    isActive ? 'text-primary' : 'nav-link-inactive'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Call To Action & Light/Dark Switch */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-primary hover:border-primary transition-all duration-300 cursor-pointer"
              aria-label="Toggle theme"
            >
              {isLightMode ? <FaMoon size={15} /> : <FaSun size={15} />}
            </button>
            
            <Link
              to="/booking"
              className="bg-primary text-black text-xs uppercase tracking-[0.2em] font-extrabold px-6 py-3 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(126,217,87,0.3)]"
            >
              Book Simulator
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-primary p-2 focus:outline-none transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#080808]/98 flex flex-col justify-center items-center lg:hidden px-6"
          >
            {/* Ambient background glow */}
            <div className="absolute top-1/3 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="flex flex-col gap-6 text-center z-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-heading text-2xl font-bold tracking-widest hover:text-primary block ${
                      location.pathname === link.path ? 'text-primary' : 'text-white nav-link-inactive'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              {/* Mobile Mode Switcher */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.4 }}
                className="mt-2 flex justify-center"
              >
                <button
                  onClick={() => {
                    toggleTheme()
                    setIsOpen(false)
                  }}
                  className="px-6 py-2.5 rounded-full border border-white/10 bg-white/5 text-white text-xs uppercase tracking-widest font-extrabold flex items-center gap-2 cursor-pointer"
                >
                  {isLightMode ? <FaMoon size={14} /> : <FaSun size={14} />} 
                  {isLightMode ? 'Dark Theme' : 'Light Theme'}
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.05, duration: 0.4 }}
                className="mt-4"
              >
                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="bg-primary text-black text-sm uppercase tracking-widest font-extrabold px-8 py-4 rounded-full inline-block shadow-[0_0_20px_rgba(126,217,87,0.3)]"
                >
                  Book Simulator
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
