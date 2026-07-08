import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoaderProps {
  onComplete: () => void
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  // Detect theme configuration on loader mount
  const [isLightMode, setIsLightMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      return savedTheme === 'light'
    }
    return true // Default is Light Mode
  })

  useEffect(() => {
    // Smooth loader progress counter
    const startTime = Date.now()
    const duration = 2400 // 2.4 seconds loading feel

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const currentProgress = Math.min(Math.floor((elapsed / duration) * 100), 100)

      setProgress(currentProgress)

      if (currentProgress < 100) {
        requestAnimationFrame(updateProgress)
      } else {
        setTimeout(() => {
          setIsCompleted(true)
          setTimeout(onComplete, 600) // Delay to complete the slide-up animation
        }, 300)
      }
    }

    requestAnimationFrame(updateProgress)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isCompleted && (
        <motion.div
          key="loader-container"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center transition-colors duration-300"
          style={{ backgroundColor: isLightMode ? '#F5F7FA' : '#080808' }}
        >
          {/* Neon gradient background radial glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-radial to-transparent blur-[120px] pointer-events-none"
            style={{
              backgroundImage: isLightMode
                ? 'radial-gradient(circle, rgba(126,217,87,0.06) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(126,217,87,0.1) 0%, transparent 70%)'
            }}
          />

          <div className="relative flex flex-col items-center">
            {/* Spinning glowing ring */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke={isLightMode ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.03)'}
                  strokeWidth="2"
                  fill="transparent"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="58"
                  stroke="#7ED957"
                  strokeWidth="3"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 58}
                  strokeDashoffset={2 * Math.PI * 58 * (1 - progress / 100)}
                  style={{ filter: 'drop-shadow(0 0 8px rgba(126, 217, 87, 0.6))' }}
                  transition={{ ease: 'easeOut' }}
                />
              </svg>

              {/* Rolling/Spinning Golf Ball Icon in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg relative overflow-hidden"
                  style={{
                    boxShadow: isLightMode
                      ? 'inset -3px -3px 8px rgba(0,0,0,0.1), 0 4px 15px rgba(0,0,0,0.06)'
                      : 'inset -3px -3px 8px rgba(0,0,0,0.15), 0 0 15px rgba(255,255,255,0.8)'
                  }}
                >
                  {/* Procedural golf dimples on loader ball */}
                  <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 p-1 opacity-20 gap-0.5">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className="bg-black/50 rounded-full w-1.5 h-1.5" />
                    ))}
                  </div>
                  <div className="w-1.5 h-1.5 bg-black/10 rounded-full absolute top-3 left-4" />
                </motion.div>
              </div>
            </div>

            {/* Brand Logo & Details */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-8 text-center"
            >
              <h1 className="font-heading text-3xl font-extrabold tracking-[0.25em]" style={{ color: isLightMode ? '#1A202C' : '#ffffff' }}>
                BROKEN <span className="text-primary">TEES</span>
              </h1>
              <p className="text-[10px] tracking-[0.4em] uppercase mt-2" style={{ color: isLightMode ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.4)' }}>
                Mobile Fun Simulator
              </p>
            </motion.div>

            {/* Loading Percentage Counter */}
            <div className="mt-12 h-14 flex items-center justify-center mb-8">
              <span
                className="font-heading text-4xl font-extrabold tracking-wide"
                style={{ color: isLightMode ? '#1A202C' : 'rgba(255,255,255,0.85)' }}
              >
                {progress}%
              </span >
            </div>
          </div>

          {/* Loader status bar bottom */}

        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Loader
