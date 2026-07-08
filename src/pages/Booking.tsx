import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { z } from 'zod'
import { useBookingStore } from '../store/useBookingStore'
import type { EventType, PackageType } from '../store/useBookingStore'
import SEO from '../components/SEO'
import { FaCalendarAlt, FaClock, FaCheckCircle, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaUsers, FaPlusCircle, FaRegCreditCard } from 'react-icons/fa'

// Zod schemas for local validation at each step
const step1Schema = z.object({
  eventType: z.enum([
    'Wedding', 'Birthday', 'Bachelor Party', 'Bachelorette Party',
    'Corporate Event', 'Community Event', 'Private Event', 'School Event',
    'Charity Event', 'Festival', 'Sports Event'
  ] as const, { message: 'Please select an event type.' })
})

const step2Schema = z.object({
  packageType: z.enum(['red', 'white', 'blue', 'custom'] as const, {
    message: 'Please select a package.'
  }),
  customHours: z.number().min(1, 'Hours must be at least 1')
})

const step3Schema = z.object({
  date: z.string().min(1, 'Please select a date.'),
  timeSlot: z.string().min(1, 'Please select a time slot.')
})

const step4Schema = z.object({
  location: z.string().min(5, 'Please provide a valid location address (min 5 chars).'),
  guestsCount: z.number().min(1, 'Please estimate guest count.')
})

const step5Schema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(10, 'Please enter a valid 10-digit phone number.')
})

export const Booking: React.FC = () => {
  const { currentStep, data, pricing, setStep, nextStep, prevStep, updateData, resetBooking } = useBookingStore()
  const [errorMsg, setErrorMsg] = useState('')
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  // Local validation states for checkout fields
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCVV, setCardCVV] = useState('')

  const handleSelectEvent = (type: EventType) => {
    updateData({ eventType: type })
    setErrorMsg('')
  }

  const handleSelectPackage = (type: PackageType) => {
    updateData({ packageType: type })
    setErrorMsg('')
  }

  const validateCurrentStep = () => {
    try {
      if (currentStep === 1) {
        step1Schema.parse({ eventType: data.eventType })
      } else if (currentStep === 2) {
        step2Schema.parse({ packageType: data.packageType, customHours: data.customHours })
      } else if (currentStep === 3) {
        step3Schema.parse({ date: data.date, timeSlot: data.timeSlot })
      } else if (currentStep === 4) {
        step4Schema.parse({ location: data.location, guestsCount: data.guestsCount })
      } else if (currentStep === 5) {
        step5Schema.parse({ fullName: data.fullName, email: data.email, phone: data.phone })
      }
      setErrorMsg('')
      return true
    } catch (err) {
      if (err instanceof z.ZodError) {
        setErrorMsg(err.issues[0].message)
      }
      return false
    }
  }

  const handleNext = () => {
    if (validateCurrentStep()) {
      nextStep()
    }
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulated bank processing
    setShowPaymentModal(false)
    setIsSuccess(true)
  }

  const eventOptions: EventType[] = [
    'Wedding', 'Birthday', 'Bachelor Party', 'Bachelorette Party',
    'Corporate Event', 'Community Event', 'Private Event', 'School Event',
    'Charity Event', 'Festival', 'Sports Event'
  ]

  const timeSlots = [
    '10:00 AM - 12:00 PM',
    '1:00 PM - 3:00 PM',
    '4:00 PM - 6:00 PM',
    '7:00 PM - 9:00 PM',
    'Custom hours (Technician will coordinate details)'
  ]

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Book a Portable Simulator Rental" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Booking Portal</span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mt-4">
            Reserve Simulator
          </h1>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        {/* Stepper Timeline Progress */}
        <div className="mb-10 flex items-center justify-between max-w-xl mx-auto text-xs font-semibold uppercase tracking-widest text-white/40">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className="flex items-center">
              <button
                onClick={() => {
                  if (num < currentStep) setStep(num)
                }}
                disabled={num >= currentStep}
                className={`w-8 h-8 rounded-full border flex items-center justify-center font-heading transition-all ${
                  num === currentStep
                    ? 'border-primary bg-primary text-black font-extrabold text-shadow-sm shadow-primary/40 scale-110'
                    : num < currentStep
                    ? 'border-primary text-primary bg-primary/10 cursor-pointer'
                    : 'border-white/10 text-white/30 cursor-not-allowed'
                }`}
              >
                {num}
              </button>
              {num < 6 && <div className={`h-[1px] w-8 sm:w-12 mx-1 ${num < currentStep ? 'bg-primary' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        {/* Error message */}
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs tracking-wider uppercase font-bold text-center"
          >
            ⚠️ {errorMsg}
          </motion.div>
        )}

        {/* Booking Container */}
        <div className="glass-premium rounded-3xl p-8 border border-white/10 min-h-[420px] flex flex-col justify-between shadow-2xl relative">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: EVENT SELECTION */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 1: Choose Your Celebration</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {eventOptions.map((type) => {
                    const isSelected = data.eventType === type
                    return (
                      <button
                        key={type}
                        onClick={() => handleSelectEvent(type)}
                        className={`p-4 rounded-xl border text-xs tracking-wider uppercase font-bold text-center cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(126,217,87,0.2)]'
                            : 'border-white/5 bg-[#121212] hover:border-white/20'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: PACKAGE CHOICE */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 2: Select Rental Duration</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {[
                    { id: 'red', name: 'Red Tee Box', time: '2 Hours', price: '$400' },
                    { id: 'white', name: 'White Tee Box', time: '4 Hours', price: '$600' },
                    { id: 'blue', name: 'Blue Tee Box', time: '6 Hours', price: '$800' },
                  ].map((pkg) => {
                    const isSelected = data.packageType === pkg.id
                    return (
                      <button
                        key={pkg.id}
                        onClick={() => handleSelectPackage(pkg.id as PackageType)}
                        className={`p-6 rounded-xl border flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(126,217,87,0.2)]'
                            : 'border-white/5 bg-[#121212] hover:border-white/20'
                        }`}
                      >
                        <span className="font-heading text-lg font-bold">{pkg.name}</span>
                        <span className="text-[10px] text-white/50 uppercase tracking-widest">{pkg.time}</span>
                        <span className="text-xl font-extrabold text-white mt-2">{pkg.price}</span>
                      </button>
                    )
                  })}
                </div>

                <div className="border-t border-white/5 pt-6">
                  <button
                    onClick={() => handleSelectPackage('custom')}
                    className={`w-full p-4 rounded-xl border text-center font-bold text-xs uppercase tracking-widest cursor-pointer transition-all ${
                      data.packageType === 'custom'
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-white/5 bg-[#121212] hover:border-white/20'
                    }`}
                  >
                    Custom Hours (Exceeding 6 Hours)
                  </button>

                  {data.packageType === 'custom' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
                    >
                      <div className="flex-1 w-full text-center sm:text-left">
                        <label className="text-xs text-white/40 uppercase tracking-widest font-bold block mb-1">
                          Total Simulator Hours
                        </label>
                        <span className="text-sm text-white/80 leading-none">
                          Rate: $800 for 6 hours + $100 per additional hour.
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateData({ customHours: Math.max(7, data.customHours - 1) })}
                          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center font-extrabold text-lg hover:border-primary text-white cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-heading text-2xl font-black w-8 text-center text-primary">
                          {data.customHours}
                        </span>
                        <button
                          onClick={() => updateData({ customHours: Math.min(24, data.customHours + 1) })}
                          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center font-extrabold text-lg hover:border-primary text-white cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STEP 3: DATE & TIME */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left space-y-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 3: Select Date & Time Slot</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date Input */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-3 font-bold flex items-center gap-2">
                      <FaCalendarAlt /> Date
                    </label>
                    <input
                      type="date"
                      value={data.date}
                      onChange={(e) => updateData({ date: e.target.value })}
                      min={new Date().toISOString().split('T')[0]} // Prevents picking past dates
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full"
                      required
                    />
                  </div>

                  {/* Time slot select */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-3 font-bold flex items-center gap-2">
                      <FaClock /> Time Slot
                    </label>
                    <select
                      value={data.timeSlot}
                      onChange={(e) => updateData({ timeSlot: e.target.value })}
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full"
                      required
                    >
                      <option value="">-- Choose Time Window --</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: LOCATION & ESTIMATIONS */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left space-y-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 4: Venue & Guests details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Location Address */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                      <FaMapMarkerAlt /> Delivery Location Address
                    </label>
                    <input
                      type="text"
                      value={data.location}
                      onChange={(e) => updateData({ location: e.target.value })}
                      placeholder="e.g. 123 Main St, Greenville, SC 29601"
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary w-full"
                      required
                    />
                  </div>

                  {/* Guests count */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                      <FaUsers /> Estimated Guests
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateData({ guestsCount: Math.max(5, data.guestsCount - 5) })}
                        className="w-10 h-10 rounded-lg bg-[#121212] border border-white/10 flex items-center justify-center font-extrabold text-lg hover:border-primary text-white cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-heading text-xl font-bold w-12 text-center text-primary">
                        {data.guestsCount}
                      </span>
                      <button
                        onClick={() => updateData({ guestsCount: Math.min(300, data.guestsCount + 5) })}
                        className="w-10 h-10 rounded-lg bg-[#121212] border border-white/10 flex items-center justify-center font-extrabold text-lg hover:border-primary text-white cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Extra Hours Addition on Standard Package */}
                {data.packageType !== 'custom' && data.packageType !== '' && (
                  <div className="flex flex-col p-4 bg-white/5 border border-white/5 rounded-xl">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <h4 className="font-bold text-white text-xs uppercase tracking-widest flex items-center gap-2">
                          <FaPlusCircle className="text-primary" /> Add Extra Play Time?
                        </h4>
                        <p className="text-white/40 text-xs mt-1">Need 1 or 2 more hours? Billed at +$100 per additional hour.</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateData({ extraHours: Math.max(0, data.extraHours - 1) })}
                          className="w-8 h-8 rounded bg-[#121212] border border-white/10 flex items-center justify-center font-bold text-sm text-white cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-heading text-lg font-bold w-6 text-center text-primary">
                          {data.extraHours}
                        </span>
                        <button
                          onClick={() => updateData({ extraHours: Math.min(4, data.extraHours + 1) })}
                          className="w-8 h-8 rounded bg-[#121212] border border-white/10 flex items-center justify-center font-bold text-sm text-white cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Special Requests */}
                <div className="flex flex-col">
                  <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold">
                    Special Inquiries & Custom Requests
                  </label>
                  <textarea
                    value={data.specialRequests}
                    onChange={(e) => updateData({ specialRequests: e.target.value })}
                    rows={3}
                    placeholder="e.g. customized scoreboard api display, specific virtual course selections..."
                    className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none w-full"
                  />
                </div>
              </motion.div>
            )}

            {/* STEP 5: CONTACT INFORMATION */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left space-y-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 5: Customer Details</h3>
                
                <div className="space-y-4">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                      <FaUser /> Full Name
                    </label>
                    <input
                      type="text"
                      value={data.fullName}
                      onChange={(e) => updateData({ fullName: e.target.value })}
                      placeholder="e.g. John Smith"
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary w-full"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                      <FaEnvelope /> Email Address
                    </label>
                    <input
                      type="email"
                      value={data.email}
                      onChange={(e) => updateData({ email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary w-full"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label className="text-xs text-white/50 uppercase tracking-widest mb-2 font-bold flex items-center gap-2">
                      <FaPhone /> Mobile Phone Number
                    </label>
                    <input
                      type="tel"
                      value={data.phone}
                      onChange={(e) => updateData({ phone: e.target.value })}
                      placeholder="e.g. 864-555-0199"
                      className="bg-[#121212] border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary w-full"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 6: SUMMARY & INVOICE */}
            {currentStep === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-left space-y-6"
              >
                <h3 className="font-heading text-xl font-bold text-white mb-6">Step 6: Review & Confirmation</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Details Summary */}
                  <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/5 text-xs">
                    <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-primary border-b border-white/5 pb-2">
                      Reservation Summary
                    </h4>
                    <p><strong className="text-white/40 uppercase tracking-wider block">Event Type</strong> {data.eventType}</p>
                    <p>
                      <strong className="text-white/40 uppercase tracking-wider block">Package & Play Time</strong> 
                      {data.packageType === 'red' && 'Red Tee Box (2 Hours)'}
                      {data.packageType === 'white' && 'White Tee Box (4 Hours)'}
                      {data.packageType === 'blue' && 'Blue Tee Box (6 Hours)'}
                      {data.packageType === 'custom' && `Custom Hours (${data.customHours} Hours)`}
                      {data.extraHours > 0 && ` (+${data.extraHours} extra hours)`}
                    </p>
                    <p><strong className="text-white/40 uppercase tracking-wider block">Target Date & Slot</strong> {data.date} | {data.timeSlot}</p>
                    <p><strong className="text-white/40 uppercase tracking-wider block">Logistics Venue</strong> {data.location}</p>
                    <p><strong className="text-white/40 uppercase tracking-wider block">Contact Customer</strong> {data.fullName} ({data.phone})</p>
                  </div>

                  {/* Right Column: Pricing Breakdown */}
                  <div className="space-y-4 bg-white/5 p-6 rounded-xl border border-white/5">
                    <h4 className="font-heading font-bold text-sm uppercase tracking-widest text-primary border-b border-white/5 pb-2 text-left">
                      Cost Calculation
                    </h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-white/60">Base Package Cost:</span>
                        <span className="font-bold">${pricing.basePrice}</span>
                      </div>
                      {pricing.extraHoursPrice > 0 && (
                        <div className="flex justify-between">
                          <span className="text-white/60">Additional Hours Added:</span>
                          <span className="font-bold text-primary">+${pricing.extraHoursPrice}</span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-white/5 pt-2 text-sm">
                        <span className="text-white/80 font-bold">Total Estimated Cost:</span>
                        <span className="font-bold text-white">${pricing.totalPrice}</span>
                      </div>
                      <div className="flex justify-between border-t border-white/5 pt-2 text-xs text-primary/80">
                        <span>Securing Deposit Due Online:</span>
                        <span className="font-bold">${pricing.depositPrice}</span>
                      </div>
                      <div className="flex justify-between text-xs text-white/50">
                        <span>Remaining Balance Due at Setup:</span>
                        <span className="font-bold">${pricing.dueAtSetup}</span>
                      </div>
                    </div>

                    <div className="border border-white/10 rounded p-3 text-[10px] text-white/40 uppercase tracking-wider mt-4">
                      ℹ️ $150 deposit collected online today to lock in your date. Balance collected upon physical setup.
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav Buttons Footer */}
          <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
            {currentStep > 1 && !isSuccess ? (
              <button
                onClick={prevStep}
                className="glass hover:bg-white/10 hover:border-white/20 text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all cursor-pointer"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < 6 && !isSuccess ? (
              <button
                onClick={handleNext}
                className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(126,217,87,0.3)] cursor-pointer"
              >
                Continue
              </button>
            ) : currentStep === 6 && !isSuccess ? (
              <button
                onClick={() => setShowPaymentModal(true)}
                className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(126,217,87,0.4)] cursor-pointer"
              >
                Confirm & Pay Deposit
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Credit Card Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onSubmit={handlePaymentSubmit}
              className="glass-premium p-8 rounded-2xl border border-white/10 w-full max-w-md text-left space-y-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <h4 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                  <FaRegCreditCard className="text-primary" /> Pay Deposit ($150)
                </h4>
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="text-white/40 hover:text-white text-xs uppercase tracking-widest"
                >
                  Cancel
                </button>
              </div>

              {/* Cardholder name */}
              <div className="flex flex-col">
                <label className="text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="bg-[#121212] border border-white/10 text-white rounded px-4 py-2.5 text-xs focus:outline-none"
                  placeholder="e.g. John Doe"
                  required
                />
              </div>

              {/* Card number */}
              <div className="flex flex-col">
                <label className="text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">
                  Card Number
                </label>
                <input
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="bg-[#121212] border border-white/10 text-white rounded px-4 py-2.5 text-xs focus:outline-none"
                  placeholder="e.g. 4111 2222 3333 4444"
                  required
                />
              </div>

              {/* Expiration & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="bg-[#121212] border border-white/10 text-white rounded px-4 py-2.5 text-xs focus:outline-none"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] text-white/50 uppercase tracking-widest mb-1.5 font-bold">
                    CVV / CVC
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={cardCVV}
                    onChange={(e) => setCardCVV(e.target.value)}
                    className="bg-[#121212] border border-white/10 text-white rounded px-4 py-2.5 text-xs focus:outline-none"
                    placeholder="123"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-widest py-3.5 rounded-full transition-all shadow-[0_0_15px_rgba(126,217,87,0.3)] cursor-pointer"
              >
                Submit Payment
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080808]/98 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="glass-premium p-12 rounded-3xl border border-primary/20 max-w-lg text-center flex flex-col items-center justify-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-radial from-primary/10 to-transparent blur-2xl pointer-events-none" />
              <FaCheckCircle className="text-primary text-7xl mb-6 animate-bounce" />
              <h2 className="font-heading text-3xl font-black text-white mb-4">
                Booking Completed!
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-sm">
                We have processed your $150 deposit and reserved your event date! A confirmation email has been dispatched to <strong className="text-white">{data.email}</strong>. Our logistics manager will call you shortly to confirm setup directions.
              </p>

              <button
                onClick={() => {
                  setIsSuccess(false)
                  resetBooking()
                }}
                className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all shadow-[0_0_15px_rgba(126,217,87,0.3)] cursor-pointer"
              >
                Make Another Booking
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Booking
