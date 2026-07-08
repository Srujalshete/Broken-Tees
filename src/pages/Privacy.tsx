import React from 'react'
import SEO from '../components/SEO'

export const Privacy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white text-left">
      <SEO title="Privacy Policy" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h1 className="font-heading text-3xl md:text-5xl font-black mb-8 text-white">Privacy Policy</h1>
        <div className="space-y-6 text-white/70 text-sm leading-relaxed">
          <p>Last updated: July 9, 2026</p>
          <p>
            At Broken Tees Mobile Fun, we prioritize the protection of your personal details. This Privacy Policy details how we collect, store, utilize, and protect your information when you interact with our website or book our mobile simulator rentals.
          </p>
          
          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
          <p>
            We collect personal details that you explicitly provide when booking a simulator or filling out our contact form, including: Name, email address, phone number, physical address (for mobile setup logistics), and specific details of your private event.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <p>
            We use your data to manage and execute your event bookings, coordinate equipment deliveries, notify you of rental timeline changes, process transactions, and communicate promotional offers if you opt into our newsletter list.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">3. Payment & Transaction Security</h2>
          <p>
            We process all digital deposits and payments using secure payment providers. Broken Tees does not collect or store full credit card details directly on our servers.
          </p>

          <h2 className="font-heading text-xl font-bold text-white mt-8 mb-4">4. Sharing Your Data</h2>
          <p>
            We do not sell, rent, or distribute your personal details to outside third parties. We only share details with trusted logistics partners or service technicians required to deliver and manage the simulator setup at your specified location.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Privacy
