import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { FaChevronLeft, FaChevronRight, FaTimes, FaSearchPlus } from 'react-icons/fa'

interface GalleryItem {
  id: number
  category: 'weddings' | 'corporate' | 'parties' | 'setup'
  title: string
  url: string
}

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'weddings' | 'corporate' | 'parties' | 'setup'>('all')
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null)

  const items: GalleryItem[] = [
    { id: 1, category: 'setup', title: 'Full Simulator Bay Setup', url: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80' },
    { id: 2, category: 'weddings', title: 'Wedding Cocktail Hour Fun', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80' },
    { id: 3, category: 'corporate', title: 'Corporate Networking Event', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80' },
    { id: 4, category: 'parties', title: 'Bachelor Party Longest Drive', url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80' },
    { id: 5, category: 'parties', title: 'Driveway Birthday Outing', url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80' },
    { id: 6, category: 'setup', title: 'Precision Launch Sensors', url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&q=80' },
    { id: 7, category: 'weddings', title: 'Evening Reception Golf Challenge', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80' },
    { id: 8, category: 'corporate', title: 'Team Building Driving Range', url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80' },
    { id: 9, category: 'setup', title: 'Premium Iron Selection', url: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=800&q=80' }
  ]

  const filteredItems = filter === 'all' ? items : items.filter((item) => item.category === filter)

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1))
    }
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (activePhotoIndex !== null) {
      setActivePhotoIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1))
    }
  }

  return (
    <div className="pt-32 pb-24 bg-[#080808] text-white relative">
      <SEO title="Interactive Photo Gallery - Event Highlights" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Captured Memories</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mt-4">
            Our Gallery
          </h1>
          <div className="w-12 h-[2px] bg-primary mx-auto mt-4" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'setup', label: 'Simulator Setup' },
            { id: 'weddings', label: 'Weddings' },
            { id: 'corporate', label: 'Corporate' },
            { id: 'parties', label: 'Private Parties' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-extrabold transition-all duration-300 cursor-pointer ${
                filter === btn.id
                  ? 'bg-primary text-black shadow-[0_0_15px_rgba(126,217,87,0.3)]'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                onClick={() => setActivePhotoIndex(idx)}
                className="group relative h-80 rounded-2xl overflow-hidden border border-white/5 cursor-pointer shadow-xl"
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-black shadow-lg">
                    <FaSearchPlus size={16} />
                  </div>
                </div>
                
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent z-15 text-left">
                  <span className="text-[9px] uppercase tracking-widest text-primary font-bold">
                    {item.category}
                  </span>
                  <h4 className="font-heading text-base font-bold text-white mt-1">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer z-55"
              aria-label="Close Lightbox"
            >
              <FaTimes size={18} />
            </button>

            {/* Left Control */}
            <button
              onClick={handlePrev}
              className="absolute left-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer z-55"
              aria-label="Previous Photo"
            >
              <FaChevronLeft size={16} />
            </button>

            {/* Photo Container */}
            <motion.div
              key={activePhotoIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[80vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[activePhotoIndex].url}
                alt={filteredItems[activePhotoIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl border border-white/10 shadow-2xl"
              />
              <div className="mt-4 text-center">
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                  {filteredItems[activePhotoIndex].category}
                </span>
                <h3 className="font-heading text-lg md:text-xl font-bold text-white mt-1">
                  {filteredItems[activePhotoIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right Control */}
            <button
              onClick={handleNext}
              className="absolute right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer z-55"
              aria-label="Next Photo"
            >
              <FaChevronRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
