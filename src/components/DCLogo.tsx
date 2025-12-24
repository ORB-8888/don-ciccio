import { motion } from 'framer-motion'

export function DCLogo() {
  return (
    <motion.div
      className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Liquid transparent blurry circle */}
      <div className="absolute inset-0 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl" />
      
      {/* Inner subtle glow */}
      <motion.div 
        className="absolute inset-2 rounded-full bg-gradient-to-br from-white/10 via-transparent to-white/5"
        animate={{ 
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* DC Text - Centered */}
      <motion.span
        className="relative z-10 text-6xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter"
        style={{ 
          fontFamily: "'Bebas Neue', 'Anton', 'Passion One', sans-serif",
          textShadow: '0 4px 30px rgba(255,255,255,0.1)'
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        DC
      </motion.span>
    </motion.div>
  )
}
