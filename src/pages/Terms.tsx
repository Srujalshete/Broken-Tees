import React from 'react'
import SEO from '../components/SEO'

export const Terms: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white text-left">
      <SEO title="Terms & Conditions" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h1 className="font-heading text-3xl md:text-5xl font-black mb-8 text-white">Terms & Conditions</h1>
        <div className="space-y-6 text-white/70 text-sm leading-relaxed">
          <p>Last updated: July 9, 2026</p>
          
          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">1. Booking & Rental Approvals</h2>
          <p>
            By booking a simulator with Broken Tees Mobile Fun, you confirm that your venue satisfies our spatial setup parameters (minimum of 15x15x10ft space, solid flat floor, and access to electrical outlets).
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">2. Deposit & Remaining Balance Policy</h2>
          <p>
            A $150 security deposit is collected online at the time of booking to secure your requested date in our master calendar. The remaining balance for your selected event package is due in full upon arrival and successful physical setup of the simulator bay.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">3. Cancellation & Rescheduling Rules</h2>
          <p>
            Cancellation or rescheduling notices must be provided at least 72 hours before the scheduled setup time. If notice is given under 72 hours, the deposit is forfeited.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">4. Weather & Location Rules</h2>
          <p>
            For outdoor setups, the client is responsible for providing sufficient overhead protection (e.g. canopy tent or pavilion) to protect simulator electronics from direct sunlight or light rain. In severe weather, we reserve the right to coordinate an indoor relocation or reschedule the booking.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">5. Damage & Safety Liability</h2>
          <p>
            Guests must follow the instructions of the on-site technician. Broken Tees reserves the right to suspend simulator play if guests behave unsafely or cause intentional damage to tracking sensors or projector screens.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Terms
