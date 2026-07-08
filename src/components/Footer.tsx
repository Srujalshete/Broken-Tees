import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaChevronUp, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#050505] border-t border-white/5 pt-20 pb-10 px-6 md:px-12 overflow-hidden z-10">
      {/* Background neon green ambient glows */}
      <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[200px] h-[200px] bg-white/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Company Pitch */}
        <div className="flex flex-col items-start">
          <Link to="/" className="flex flex-col items-start mb-6">
            <span className="font-heading text-2xl font-extrabold tracking-[0.2em] text-white">
              BROKEN <span className="text-primary">TEES</span>
            </span>
            <span className="text-[8px] tracking-[0.45em] text-white/50 uppercase -mt-0.5">
              Mobile Fun Simulator
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-6">
            We bring the high-end golf simulation experience directly to your events. Weddings, parties, corporate outings, and community celebrations—we handle it all.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300"
              aria-label="Facebook"
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300"
              aria-label="Instagram"
            >
              <FaInstagram size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-xs tracking-[0.25em] text-white uppercase font-bold mb-6">
            Explore
          </h4>
          <ul className="space-y-3">
            {[
              { name: 'Home', path: '/' },
              { name: 'About Us', path: '/about' },
              { name: 'Our Packages', path: '/packages' },
              { name: 'Event Customization', path: '/events' },
              { name: 'Interactive Gallery', path: '/gallery' },
              { name: 'Book Simulator', path: '/booking' },
            ].map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-white/50 text-sm hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info from flyer */}
        <div>
          <h4 className="font-heading text-xs tracking-[0.25em] text-white uppercase font-bold mb-6">
            Get In Touch
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <FaPhoneAlt className="text-primary mt-1 flex-shrink-0" />
              <div>
                <span className="block text-xs text-white/40 uppercase tracking-widest font-semibold mb-0.5">
                  Call or Text
                </span>
                <a
                  href="tel:8644738913"
                  className="text-white/80 hover:text-primary text-sm font-semibold tracking-wide transition-colors duration-300"
                >
                  864-473-8913
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="text-primary mt-1 flex-shrink-0" />
              <div>
                <span className="block text-xs text-white/40 uppercase tracking-widest font-semibold mb-0.5">
                  Email
                </span>
                <a
                  href="mailto:brokentees55@gmail.com"
                  className="text-white/80 hover:text-primary text-sm font-semibold tracking-wide transition-colors duration-300"
                >
                  brokentees55@gmail.com
                </a>
              </div>
            </li>
            <li className="text-white/50 text-sm leading-relaxed">
              Serving Upstate South Carolina & surrounding areas. We bring the fun to you!
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="font-heading text-xs tracking-[0.25em] text-white uppercase font-bold mb-6">
            Stay Updated
          </h4>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            Subscribe to receive exclusive offers, package updates, and event tips.
          </p>
          <form 
            onSubmit={(e) => e.preventDefault()} 
            className="flex flex-col sm:flex-row gap-2 w-full"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="bg-[#121212] border border-white/10 text-white placeholder-white/30 text-sm px-4 py-3 rounded-full focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full transition-all duration-300"
              required
            />
            <button
              type="submit"
              className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(126,217,87,0.2)] whitespace-nowrap cursor-pointer"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left text-xs text-white/40">
        <div>
          <p>&copy; {currentYear} Broken Tees Mobile Fun. All rights reserved.</p>
          <div className="flex gap-4 justify-center md:justify-start mt-2">
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link to="/terms" className="hover:text-primary transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>

        {/* Back to top button */}
        <button
          onClick={handleScrollToTop}
          className="w-10 h-10 rounded-full bg-light-gray flex items-center justify-center hover:bg-primary hover:text-black hover:scale-110 transition-all duration-300 shadow-md group cursor-pointer"
          aria-label="Back to top"
        >
          <FaChevronUp size={14} className="group-hover:animate-bounce" />
        </button>
      </div>
    </footer>
  )
}

export default Footer
