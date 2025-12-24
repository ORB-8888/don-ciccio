import { motion } from 'framer-motion'
import logoImage from '@/assets/images/doncicciologo.png'

interface HeroSectionProps {
  language: 'it' | 'en'
}

const content = {
  it: {
    subtitle: 'ARTISTA PALERMITANO',
    cta: 'Scopri la musica'
  },
  en: {
    subtitle: 'PALERMITAN ARTIST',
    cta: 'Discover the music'
  }
}

export function HeroSection({ language }: HeroSectionProps) {
  const text = content[language]

  return (
    <section className="min-h-screen flex items-center justify-center px-8 md:px-16 relative">
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center space-y-12"
        >
          <motion.div
            className="w-48 h-48 md:w-64 md:h-64 rounded-full glassmorphic flex items-center justify-center relative group overflow-hidden"
            whileHover={{ scale: 1.05 }}
            animate={{
              boxShadow: [
                '0 0 30px oklch(0.82 0.15 195 / 0.2)',
                '0 0 60px oklch(0.55 0.25 25 / 0.3)',
                '0 0 30px oklch(0.82 0.15 195 / 0.2)',
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <img 
              src={logoImage} 
              alt="Don Ciccio Logo" 
              className="w-full h-full object-cover"
            />
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-primary"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ opacity: 0.3 }}
            />
          </motion.div>

          <div className="space-y-6">
            <motion.h1
              className="font-display text-6xl md:text-8xl lg:text-9xl gradient-text"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Don Ciccio
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl tracking-[0.3em] text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {text.subtitle}
            </motion.p>
          </div>

          <motion.div
            className="relative group cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              document.getElementById('music')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <div className="absolute inset-0 bg-primary blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
            <div className="relative px-12 py-4 bg-primary/90 backdrop-blur-sm border border-primary-foreground/20 clip-corners">
              <span className="font-display text-2xl text-primary-foreground tracking-wider">
                {text.cta}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  )
}
