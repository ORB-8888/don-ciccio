import { motion } from 'framer-motion'
import logoImage from '@/assets/images/logo.png'

export function DCLogo() {
  return (
    <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 flex items-center justify-center">
      {/* Liquid glass backdrop */}
      <div className="absolute inset-0 rounded-full backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl" />
      
      {/* Logo Image - fades in */}
      <motion.img 
        src={logoImage} 
        alt="Don Ciccio" 
        className="relative z-10 w-full h-full object-contain"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
    </div>
  )
}
