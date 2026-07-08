import React from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { FaClock, FaCheck, FaDollarSign, FaInfoCircle, FaShieldAlt } from 'react-icons/fa'

export const Packages: React.FC = () => {
  const tiers = [
    {
      id: 'red',
      name: 'Red Tee Box',
      hours: '2 Hours of Sim Play',
      price: 400,
      color: 'border-red-500/20 text-red-500 bg-red-500',
      description: 'Ideal for brief events, birthday gatherings, or smaller cocktail hour setups.',
      features: [
        'Full HD Simulator Enclosure',
        'Technician Setup & Calibration',
        'PGA Launch Monitor tracking',
        'Included Golf Clubs & Balls',
        'Up to 15 active players',
        'Longest Drive Challenge mode'
      ]
    },
    {
      id: 'white',
      name: 'White Tee Box',
      hours: '4 Hours of Sim Play',
      price: 600,
      color: 'border-white/20 text-white bg-white',
      popular: true,
      description: 'Perfect for standard weddings, company team building, or bachelor parties.',
      features: [
        'Full HD Simulator Enclosure',
        'Technician Setup & Calibration',
        'PGA Launch Monitor tracking',
        'Included Golf Clubs & Balls',
        'Up to 40 active players',
        'Closest-to-the-Pin Challenge mode',
        'Custom corporate slide integration',
        'Technician support on-site'
      ]
    },
    {
      id: 'blue',
      name: 'Blue Tee Box',
      hours: '6 Hours of Sim Play',
      price: 800,
      color: 'border-blue-500/20 text-blue-500 bg-blue-500',
      description: 'The ultimate luxury event package. Designed for full-day tournaments or all-night receptions.',
      features: [
        'Full HD Simulator Enclosure',
        'Technician Setup & Calibration',
        'PGA Launch Monitor tracking',
        'Included Golf Clubs & Balls',
        'Unlimited active players',
        'Interactive Leaderboard & Tournament',
        'Custom logo projection on screen',
        'Full event coaching & tip support',
        'Flexible hours extension options'
      ]
    }
  ]

  const terms = [
    {
      icon: <FaShieldAlt size={20} className="text-primary mt-1" />,
      title: '72-Hour Cancellation Notice',
      desc: 'To cancel or reschedule your event, notice must be given at least 72 hours before the scheduled setup time to retain deposit value.'
    },
    {
      icon: <FaDollarSign size={20} className="text-primary mt-1" />,
      title: '$150 Security Deposit',
      desc: 'A security deposit of $150 is collected online at the time of reservation to lock down your event date in our master calendar.'
    },
    {
      icon: <FaInfoCircle size={20} className="text-primary mt-1" />,
      title: 'Setup & Balance Collection',
      desc: 'The remaining balance of your selected package will be collected upon arrival and successful physical setup of the simulator bay.'
    }
  ]

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Packages & Pricing - Red, White, Blue Tee Boxes" />

      {/* Ambient background blur */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Pricing Guide</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mt-4">
            Select Your Package
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed">
            Choose a tier that aligns with your event duration. All hires include our full premium visual enclosure, safety nets, clubs, real balls, and active tech support.
          </p>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {tiers.map((pkg) => (
            <div
              key={pkg.id}
              className={`glass-premium rounded-3xl p-8 border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                pkg.popular 
                  ? 'border-primary shadow-[0_0_40px_rgba(126,217,87,0.2)] lg:scale-105 z-10' 
                  : 'border-white/5 hover:border-white/20'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-primary text-black font-extrabold text-[9px] uppercase tracking-widest px-3.5 py-1 rounded-full">
                  Best Value
                </div>
              )}

              <div>
                {/* Visual marker */}
                <div className="flex items-center gap-3 mb-6">
                  <span className={`w-3.5 h-3.5 rounded-full ${pkg.color.split(' ').pop()}`} />
                  <h3 className="font-heading text-2xl font-bold text-white">{pkg.name}</h3>
                </div>

                <p className="text-white/50 text-xs leading-relaxed mb-6">
                  {pkg.description}
                </p>

                {/* Price block */}
                <div className="border-y border-white/5 py-6 mb-6 text-left flex items-baseline gap-2">
                  <span className="font-heading text-5xl font-black text-white">${pkg.price}</span>
                  <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Flat Rate</span>
                </div>

                {/* Hours Details */}
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-8">
                  <FaClock />
                  <span>{pkg.hours}</span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8 text-left text-sm text-white/70">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheck className="text-primary mt-1 text-xs flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <Link
                to="/booking"
                className={`w-full py-4 rounded-full text-xs uppercase tracking-widest font-extrabold text-center transition-all duration-300 block ${
                  pkg.popular 
                    ? 'bg-primary text-black hover:bg-white shadow-[0_0_20px_rgba(126,217,87,0.3)]' 
                    : 'bg-white/5 text-white hover:bg-white/15 border border-white/10'
                }`}
              >
                Book {pkg.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Custom Hours Banner */}
        <div className="glass p-8 md:p-12 rounded-3xl border border-white/5 mb-28 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-bl-[200px] pointer-events-none" />
          <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-4">
            Custom Durations & Packages Exceeding 6 Hours
          </h3>
          <p className="text-white/60 text-sm leading-relaxed max-w-2xl mx-auto mb-8">
            Hosting a multi-day conference, weekend festival, or late-night wedding celebration? 
            Any hours requested beyond the 6-hour Blue Tee Box are billed at a flat rate of <strong className="text-primary">+$100 per additional hour</strong>.
          </p>
          <Link
            to="/booking"
            className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 inline-block hover:scale-105 shadow-[0_0_20px_rgba(126,217,87,0.2)]"
          >
            Calculate Custom Booking
          </Link>
        </div>

        {/* Booking and Policy Guidelines */}
        <div>
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-extrabold text-white">Booking Guidelines & Terms</h2>
            <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {terms.map((t, idx) => (
              <div key={idx} className="glass p-8 rounded-2xl border border-white/5 text-left flex gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex-shrink-0 h-11 w-11 flex items-center justify-center">
                  {t.icon}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">{t.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Packages
