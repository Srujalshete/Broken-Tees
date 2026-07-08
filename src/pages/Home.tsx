import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaArrowRight, FaCalendarCheck, FaRegLightbulb, FaTools, FaTrophy, FaVolumeUp } from 'react-icons/fa'
import GolfScene from '../three/GolfScene'
import SEO from '../components/SEO'

gsap.registerPlugin(ScrollTrigger)

export const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  // GSAP animations for statistic counting and scroll reveals
  useEffect(() => {
    const stats = statsRef.current?.querySelectorAll('.stat-count')
    if (stats) {
      stats.forEach((stat) => {
        const val = parseInt(stat.getAttribute('data-value') || '0', 10)
        gsap.fromTo(
          stat,
          { textContent: '0' },
          {
            textContent: val.toString(),
            duration: 2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stat,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            snap: { textContent: 1 },
          }
        )
      })
    }
  }, [])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  }

  const features = [
    {
      icon: <FaTrophy className="text-primary text-3xl" />,
      title: 'PGA-Quality Simulation',
      desc: 'Play on world-famous virtual courses with hyper-accurate launch monitors tracking ball speed, launch angle, and spin.'
    },
    {
      icon: <FaTools className="text-primary text-3xl" />,
      title: 'Hassle-Free Mobile Setup',
      desc: 'We handle delivery, calibration, layout setup, and final teardown. All we need is a 15x15x10ft space!'
    },
    {
      icon: <FaVolumeUp className="text-primary text-3xl" />,
      title: 'Event Entertainment',
      desc: 'Dynamic multiplayer challenges, longest drive contests, and closest-to-the-pin mini-games to entertain golfers and newcomers alike.'
    },
    {
      icon: <FaRegLightbulb className="text-primary text-3xl" />,
      title: 'Custom Branded Visuals',
      desc: 'Display logos, sponsor banners, or personalized custom slides directly on the simulator screen for corporate visibility.'
    }
  ]

  const events = [
    { name: 'Weddings', desc: 'Add interactive golf to cocktail hours or receptions.', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80' },
    { name: 'Birthday Parties', desc: 'Host a memorable high-score challenge with friends.', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80' },
    { name: 'Bachelor Parties', desc: 'The ultimate warm-up golf competition.', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80' },
    { name: 'Bachelorette Parties', desc: 'A stylish, high-energy party experience.', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80' },
    { name: 'Corporate Events', desc: 'Perfect for client networking and team building.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80' },
    { name: 'Community Events', desc: 'Bring the neighborhood together for a golf showdown.', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80' },
  ]

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-[#080808] aurora-bg">
      <SEO title="Luxury Interactive 3D Golf Simulation" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-28 pb-12 w-full overflow-hidden z-10">
        {/* Fullscreen 3D Scene Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <GolfScene />
        </div>

        {/* Text Content Overlay */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 pointer-events-none">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start text-left max-w-2xl pointer-events-auto"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs uppercase tracking-[0.25em] font-extrabold mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              We Bring The Fun to You
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05]"
            >
              REAL GOLF.<br />
              <span className="text-primary text-glow">REAL FUN.</span><br />
              ANYWHERE.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-white/60 text-base md:text-lg leading-relaxed max-w-lg"
            >
              Broken Tees offers premium, luxury mobile golf simulator setups for your private parties and events. Experience high-fidelity indoor golf with instant swing analytics.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap gap-4 items-center"
            >
              <Link
                to="/booking"
                className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(126,217,87,0.4)] flex items-center gap-2 group hover:scale-105"
              >
                Book Your Event
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/packages"
                className="glass hover:bg-white/10 hover:border-white/20 text-white font-bold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-all duration-300 border border-white/10"
              >
                Explore Packages
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY CHOOSE US SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Premium Experience</span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
            Why Choose Broken Tees
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-premium p-8 rounded-2xl glow-border flex gap-5 items-start text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] -z-10" />
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex-shrink-0">
                {feat.icon}
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. EVENT TYPES SECTION */}
      <section className="py-24 bg-[#050505] border-y border-white/5 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="text-left">
              <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Versatility</span>
              <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
                Events We Celebrate
              </h2>
            </div>
            <Link
              to="/events"
              className="text-primary hover:text-white flex items-center gap-2 text-xs uppercase tracking-widest font-extrabold mt-4 md:mt-0 group transition-colors"
            >
              See All Event Configurations
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((evt, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer"
              >
                {/* Background image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                <img
                  src={evt.image}
                  alt={evt.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Glow border overlay */}
                <div className="absolute inset-0 border border-white/10 group-hover:border-primary/50 rounded-2xl z-20 transition-all duration-300" />
                
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-left">
                  <h3 className="font-heading text-2xl font-bold text-white group-hover:text-primary transition-colors mb-2">
                    {evt.name}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {evt.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PACKAGES PREVIEW */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Simple Pricing</span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
            Choose Your Tee Box
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Red Tee Box', time: '2 Hours', price: 400, color: 'border-red-500/20 text-red-500 bg-red-500' },
            { name: 'White Tee Box', time: '4 Hours', price: 600, color: 'border-white/20 text-white bg-white', popular: true },
            { name: 'Blue Tee Box', time: '6 Hours', price: 800, color: 'border-blue-500/20 text-blue-500 bg-blue-500' },
          ].map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`glass-premium p-8 rounded-2xl border text-center flex flex-col justify-between relative overflow-hidden ${
                pkg.popular ? 'border-primary shadow-[0_0_30px_rgba(126,217,87,0.15)] scale-105' : 'border-white/5'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 bg-primary text-black font-extrabold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full">
                  Popular
                </div>
              )}
              
              <div>
                <span className={`inline-block w-3 h-3 rounded-full mb-4 ${pkg.color.split(' ').pop()}`} />
                <h3 className="font-heading text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <p className="text-white/40 text-xs uppercase tracking-widest mb-6 font-bold">{pkg.time}</p>
                
                <div className="my-6">
                  <span className="font-heading text-5xl font-extrabold text-white">${pkg.price}</span>
                </div>

                <ul className="text-white/60 text-sm space-y-3 mb-8 text-left max-w-[200px] mx-auto">
                  <li className="flex items-center gap-2">✔ Full Simulator Access</li>
                  <li className="flex items-center gap-2">✔ Live Swing Analytics</li>
                  <li className="flex items-center gap-2">✔ Included Clubs & Balls</li>
                  <li className="flex items-center gap-2">✔ Professional Setup</li>
                </ul>
              </div>

              <Link
                to="/booking"
                className={`w-full py-3.5 rounded-full text-xs uppercase tracking-widest font-extrabold transition-all duration-300 block ${
                  pkg.popular 
                    ? 'bg-primary text-black hover:bg-white shadow-[0_0_15px_rgba(126,217,87,0.3)]' 
                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                Select Package
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 glass p-6 rounded-xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/5">
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-white text-sm uppercase tracking-widest">Need more time?</h4>
            <p className="text-white/50 text-xs mt-1">If booking exceeds 6 hours, it is only +$100 per additional hour.</p>
          </div>
          <Link
            to="/booking"
            className="text-primary hover:text-white font-extrabold text-xs uppercase tracking-widest flex items-center gap-2 transition-colors"
          >
            Customize Hours
            <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* 5. STATS SECTION */}
      <section ref={statsRef} className="py-20 bg-[#050505] border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '350', suffix: '+', label: 'Events Hosted' },
            { value: '98', suffix: '%', label: 'Satisfied Clients' },
            { value: '18', suffix: '', label: 'Virtual Golf Courses' },
            { value: '150', suffix: '', label: 'Deposits Collected' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <span 
                className="font-heading text-5xl md:text-6xl font-black text-primary stat-count inline-block"
                data-value={stat.value}
              >
                0
              </span>
              <span className="font-heading text-4xl md:text-5xl font-black text-primary">{stat.suffix}</span>
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HOW IT WORKS SECTION */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Seamless Process</span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
            How It Works
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-[28px] left-[12%] right-[12%] h-[1px] bg-white/10 -z-10" />
          
          {[
            { step: '01', title: 'Reserve Online', desc: 'Select your event details, date, package tier, and customized extras inside our digital portal.' },
            { step: '02', title: 'We Deliver', desc: 'Our technician brings the simulator bay, launch monitor, screens, projector, and clubs to you.' },
            { step: '03', title: 'We Calibrate', desc: 'In under 45 minutes, we construct and calibrate the layout, checking lights and tracking settings.' },
            { step: '04', title: 'Play & Enjoy', desc: 'Real golf. Real fun. Your guests tee off, compete in challenges, and make lasting memories!' }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-light-gray border border-white/10 flex items-center justify-center font-heading text-lg font-extrabold text-primary mb-6 shadow-lg">
                {item.step}
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed max-w-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. BOOKING CTA BANNER */}
      <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto mb-20 relative z-10">
        <div className="glass-premium rounded-3xl p-10 md:p-16 border border-primary/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-radial from-primary/10 via-transparent to-transparent pointer-events-none -z-10" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-2xl pointer-events-none" />

          <FaCalendarCheck className="text-primary text-5xl mx-auto mb-6 animate-pulse" />
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6 max-w-2xl mx-auto">
            Ready to Bring Golf Fun to Your Next Event?
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-10">
            Secure your date today. Deposits are just $150 to lock in your booking, and our calendar fills up quickly for weekend events!
          </p>

          <Link
            to="/booking"
            className="bg-primary hover:bg-white text-black font-extrabold text-xs uppercase tracking-[0.25em] px-10 py-5 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(126,217,87,0.4)] inline-flex items-center gap-3 hover:scale-105"
          >
            Start Booking Now
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
