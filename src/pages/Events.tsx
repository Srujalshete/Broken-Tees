import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { FaGolfBall, FaStar } from 'react-icons/fa'

export const Events: React.FC = () => {
  const eventTypes = [
    {
      name: 'Weddings',
      desc: 'Add high-end interactive entertainment to your wedding cocktail hours or wedding receptions. Perfect for keeping guests occupied between ceremony and dinner.',
      accent: 'Best for cocktail hours',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Birthday Parties',
      desc: 'Celebrate in style! Host a simulator party in your backyard or driveway with high-score multiplayer challenges, driving contests, and virtual skins games.',
      accent: 'Ages 10 and up',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Bachelor Parties',
      desc: 'Warm up for the main golf course with a high-energy competition. Perfect for adding closest-to-the-pin challenges alongside drinks and music.',
      accent: 'Ultimate competition',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Bachelorette Parties',
      desc: 'A modern, chic option for wedding parties looking for unique activities. Combine music, digital simulation, and golf coaching for a memorable night.',
      accent: 'Unique & interactive',
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Corporate Events',
      desc: 'Ideal for client networking, team building, or product launch events. Showcase custom sponsor logos or branding slides directly on the tracking screen.',
      accent: 'Brandable screen spaces',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Community Events',
      desc: 'Bring neighbors together for a block party tournament. We design a high-throughput setup allowing players to cycle through shots quickly.',
      accent: 'Great for high throughput',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Private Events & Backyards',
      desc: 'Turn your backyard or driveway into a private premium golf range. Perfect for family reunions, summer barbeques, or weekend tournaments.',
      accent: 'Custom yard setups',
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'School & Youth Events',
      desc: 'Safe, supervised golf instruction and game modes for students. We utilize custom soft-impact safety balls and larger targets for kids.',
      accent: 'Fully supervised safety',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Charity Tournaments & Fundraisers',
      desc: 'Raise money for your cause by running closest-to-the-pin contests. Charge entry fees per shot or challenge to accumulate fundraiser donations.',
      accent: 'Glow-in-the-dark challenges',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Festivals & Sports Outings',
      desc: 'Draw a massive crowd to your local music or beer festival with a premium visual setup that acts as an eye-catching interactive highlight.',
      accent: 'High visual pull',
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=600&q=80'
    }
  ]

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Events - Weddings, Corporate, & Private Parties" />

      {/* Background glow elements */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Event Configurations</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mt-4">
            Custom Event Formats
          </h1>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-relaxed">
            We adapt our mobile simulator to fit any gathering. Explore our event setups designed for safety, guest engagement, and immersive entertainment.
          </p>
        </div>

        {/* Grid of Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {eventTypes.map((evt, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.1 }}
              className="glass-premium rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 flex flex-col md:flex-row transition-all duration-300"
            >
              {/* Image box */}
              <div className="md:w-2/5 relative h-56 md:h-auto overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/25 to-transparent z-10" />
                <img
                  src={evt.image}
                  alt={evt.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Text box */}
              <div className="md:w-3/5 p-6 flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <FaStar className="text-primary text-xs" />
                    <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{evt.accent}</span>
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-4">
                    {evt.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {evt.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                  <span className="text-[10px] tracking-wider text-white/30 uppercase flex items-center gap-1.5">
                    <FaGolfBall /> Custom Setup Included
                  </span>
                  <RouterLink
                    to="/booking"
                    className="text-primary hover:text-white font-extrabold text-[10px] uppercase tracking-widest transition-colors"
                  >
                    Configure &rarr;
                  </RouterLink>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tailored Solutions Banner */}
        <div className="glass-premium rounded-3xl p-10 md:p-16 border border-white/10 text-center relative overflow-hidden max-w-4xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-6">
            Looking for a Bespoke Corporate Setup?
          </h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-2xl mx-auto mb-10">
            For multi-day hires, high-end VIP lounges, customized scoreboard APIs, or specialized branding campaigns, 
            contact our team directly. We will custom engineer a solution that fits your agency requirements.
          </p>
          <RouterLink
            to="/contact"
            className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 inline-block shadow-[0_0_20px_rgba(126,217,87,0.2)]"
          >
            Contact Sales Team
          </RouterLink>
        </div>
      </div>
    </div>
  )
}

export default Events
