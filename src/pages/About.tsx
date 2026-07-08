import React from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import SEO from '../components/SEO'
import { FaFlagCheckered, FaHeart, FaShieldAlt, FaUsers } from 'react-icons/fa'

export const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const milestones = [
    { year: '2023', title: 'The Spark', desc: 'Broken Tees was founded in Upstate SC by a group of golf enthusiasts wanting to make the simulator experience portable.' },
    { year: '2024', title: 'First 100 Events', desc: 'Successfully hosted our first 100 events, expanding our service catalog to corporate celebrations and local festivals.' },
    { year: '2025', title: 'Dual-Sim Expansion', desc: 'Introduced our second high-performance tracking system, allowing us to support double-width setups for large tournaments.' },
    { year: '2026', title: 'Cinematic Visuals', desc: 'Upgraded all projection rigs to high-lumen laser systems, yielding crystal-clear 4K golf courses on 12-foot impact screens.' }
  ]

  const values = [
    { icon: <FaUsers size={24} className="text-primary" />, title: 'Community Centered', desc: 'We build connections by bringing a fun, social activity to communities, block parties, and fundraisers.' },
    { icon: <FaHeart size={24} className="text-primary" />, title: 'Memorable Moments', desc: 'Our mission is to guarantee every guest walks away with a smile, whether they hit a 250-yard drive or their very first shot.' },
    { icon: <FaShieldAlt size={24} className="text-primary" />, title: 'Safety & Support', desc: 'Every hire includes an active technician to ensure a safe impact cage environment and smooth, uninterrupted play.' },
    { icon: <FaFlagCheckered size={24} className="text-primary" />, title: 'PGA Accuracy', desc: 'We do not compromise on tracking. We use professional-grade launch sensors to offer real ball flight stats.' }
  ]

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white overflow-hidden relative">
      <SEO title="About Us - Our Story & Technology" />
      
      {/* Background Glow */}
      <div className="absolute top-1/4 -right-24 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Who We Are</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mt-4">
            We Bring The Fun.<br />
            You Make The Memories.
          </h1>
          <p className="mt-6 text-white/60 text-base md:text-lg leading-relaxed">
            Broken Tees was built on a simple premise: golf is a game meant to be shared. By engineering a premium, fully-portable simulator bay, we bring the prestige of a private country club directly to your wedding cocktail hour, birthday party, or backyard event.
          </p>
        </div>

        {/* Story & Tech Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-28">
          <div className="lg:col-span-6 text-left">
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-6">
              Our Professional Portable Simulator Layout
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Unlike small pop-up net setups, our simulator is a fully enclosed visual bay designed to provide a premium feel. The environment features professional black impact canvas panels, safety netting, and heavy turf mats.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              We calibrate our high-speed cameras and tracking sensors to calculate ball data, showing flight projections on a high-definition projector screen. Players tee off with real clubs and real balls, getting immediate feedback on distance, spin, and trajectory.
            </p>

            <div className="border border-white/10 rounded-2xl p-6 glass">
              <h4 className="font-heading text-sm uppercase tracking-widest text-primary font-bold mb-3">Setup Requirements:</h4>
              <ul className="text-xs space-y-2 text-white/70">
                <li>• Flat, solid ground surface (indoor or outdoor)</li>
                <li>• Minimum dimensions: 15ft width, 15ft depth, 10ft height clearance</li>
                <li>• Access to a standard 120V electrical outlet within 50 feet</li>
              </ul>
            </div>
          </div>

          {/* Graphical placeholder representing simulation setup */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden h-[400px] border border-white/10 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/40 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80" 
              alt="High Tech Golf Setup" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 z-20 text-left">
              <span className="text-xs text-primary uppercase tracking-widest font-extrabold block mb-1">High-Fidelity Tracking</span>
              <h3 className="font-heading text-xl font-bold text-white">4K Projection Rigs</h3>
            </div>
          </div>
        </div>

        {/* Milestone Timeline */}
        <div className="mb-28">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-extrabold text-white">Our Journey</h2>
            <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {milestones.map((ms, idx) => (
              <div key={idx} className="glass p-6 rounded-xl border border-white/5 text-left flex flex-col justify-between">
                <div>
                  <span className="font-heading text-3xl font-extrabold text-primary block mb-2">{ms.year}</span>
                  <h3 className="font-heading text-base font-bold text-white mb-2">{ms.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed">{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-10"
        >
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-extrabold text-white">Our Values</h2>
            <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-premium p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-2">{val.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
