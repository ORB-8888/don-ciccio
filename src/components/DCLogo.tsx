import { motion } from 'framer-motion'
import logoImage from '@/assets/images/logo.png'

export function DCLogo() {
  return (
    <motion.img 
      src={logoImage} 
      alt="Don Ciccio" 
      className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-contain"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    />
  )
}
