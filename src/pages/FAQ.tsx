import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { FaChevronDown } from 'react-icons/fa'

interface FAQItem {
  question: string
  answer: string
}

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const faqs: FAQItem[] = [
    {
      question: 'What are the space and setup requirements?',
      answer: 'Our mobile simulator bay requires a flat, solid surface of at least 15 feet in width, 15 feet in depth, and a minimum of 10 feet of vertical clearance. We will need access to a standard 120V electrical outlet within 50 feet of the setup area.'
    },
    {
      question: 'Do you provide the clubs and balls, or do we bring our own?',
      answer: 'We provide a complete set of premium clubs (both right-handed and left-handed options for men, women, and juniors) along with real golf balls designed for simulator play. You are more than welcome to bring and play with your own clubs, provided the faces are thoroughly clean to protect our impact screen.'
    },
    {
      question: 'What is your cancellation and weather policy?',
      answer: 'We require a 72-hour cancellation notice prior to your scheduled setup time to refund or transfer your $150 deposit. For outdoor events, since the electronics are sensitive, we require a covered space (such as a commercial event tent or pavilion) or we must move the setup indoors if rain or high winds are forecasted.'
    },
    {
      question: 'How does the deposit and payment structure work?',
      answer: 'According to our booking standard, a $150 security deposit is collected online at the time of reservation to secure your date. The remaining balance of your selected package (Red, White, Blue, or Custom tier) will be collected upon arrival and successful setup of the simulator bay at your venue.'
    },
    {
      question: 'How long does setup and teardown take?',
      answer: 'Setup and safety testing take approximately 45 minutes, which is done prior to your contracted start time. Teardown takes about 35 minutes. None of this setup or dismantle time counts against your rented simulation hours!'
    },
    {
      question: 'How far do you travel to host events?',
      answer: 'We are based in Upstate South Carolina (covering Greenville, Spartanburg, Anderson, and surrounding counties). We travel to venues further away for a nominal travel mileage surcharge, which is calculated during your booking inquiry.'
    }
  ]

  const toggleAccordion = (idx: number) => {
    setActiveIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Frequently Asked Questions - FAQ" />
      
      {/* Glow background */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Answers & Assistance</span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mt-4">
            Frequently Asked Questions
          </h1>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx
            return (
              <div
                key={idx}
                className="glass rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/20"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading font-semibold text-white text-base md:text-lg">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-primary flex-shrink-0"
                  >
                    <FaChevronDown size={16} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4 text-left">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default FAQ
