import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaFacebookF, FaInstagram } from 'react-icons/fa'

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulated contact form submission
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 4000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Contact Us - Booking Inquiries & Rentals" />

      {/* Background radial glow */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Inquiries</span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mt-4">
            Connect With Us
          </h1>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-6">
                Let's Discuss Your Event
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-8">
                Have specific layout dimensions to check, special scoring API integrations to request, or want to lock down details for a multi-day corporate trade show? Fill out the contact form, or get in touch directly via phone or email.
              </p>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-primary flex-shrink-0">
                    <FaPhoneAlt size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">
                      Call or Text
                    </span>
                    <a
                      href="tel:8644738913"
                      className="text-white hover:text-primary text-base font-bold transition-colors"
                    >
                      864-473-8913
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-primary flex-shrink-0">
                    <FaEnvelope size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">
                      Email Address
                    </span>
                    <a
                      href="mailto:brokentees55@gmail.com"
                      className="text-white hover:text-primary text-base font-bold transition-colors"
                    >
                      brokentees55@gmail.com
                    </a>
                  </div>
                </div>

                {/* Service Area */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-primary flex-shrink-0">
                    <FaMapMarkerAlt size={18} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-semibold">
                      Service Region
                    </span>
                    <p className="text-white/80 text-sm font-semibold">
                      Upstate South Carolina (Greenville, Spartanburg, Anderson, and surrounding areas).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social channels card */}
            <div className="mt-12 p-6 rounded-2xl glass border border-white/5">
              <h4 className="font-heading text-xs tracking-[0.2em] text-white uppercase font-bold mb-4">
                Follow Our Tour
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-white/10 hover:scale-105 transition-all"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/60 hover:text-primary hover:bg-white/10 hover:scale-105 transition-all"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  onSubmit={handleSubmit}
                  className="glass-premium p-8 rounded-2xl border border-white/5 text-left space-y-6 shadow-2xl relative"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="John Doe"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                      <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="john@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="flex flex-col">
                      <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="864-555-0199"
                      />
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col">
                      <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="Simulator Hire Query"
                        required
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                      placeholder="Hi, I would like to check availability for..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-widest py-4 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(126,217,87,0.3)] cursor-pointer hover:scale-[1.01]"
                  >
                    Send Message
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-premium p-12 rounded-2xl border border-primary/20 text-center flex flex-col items-center justify-center h-full min-h-[480px] shadow-2xl"
                >
                  <FaCheckCircle className="text-primary text-6xl mb-6 animate-bounce" />
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">
                    Message Sent Successfully
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                    Thank you for reaching out! A Broken Tees representative will review your message details and call or email you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
