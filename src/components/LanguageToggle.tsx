import { motion } from 'framer-motion'
import { GlobeHemisphereWest } from '@phosphor-icons/react'

interface LanguageToggleProps {
  language: 'it' | 'en'
  setLanguage: (lang: 'it' | 'en') => void
}

export function LanguageToggle({ language, setLanguage }: LanguageToggleProps) {
  const toggleLanguage = () => {
    setLanguage(language === 'it' ? 'en' : 'it')
  }

  return (
    <motion.button
      onClick={toggleLanguage}
      className="fixed top-8 right-8 z-50 glassmorphic px-6 py-3 rounded-full flex items-center gap-3 group hover:scale-105 transition-transform"
      whileHover={{ boxShadow: '0 0 30px oklch(0.82 0.15 195 / 0.3)' }}
      whileTap={{ scale: 0.95 }}
    >
      <GlobeHemisphereWest size={20} weight="bold" className="text-primary" />
      <div className="flex items-center gap-2">
        <motion.span
          className={`text-sm font-semibold ${language === 'it' ? 'text-primary' : 'text-muted-foreground'}`}
          animate={{ scale: language === 'it' ? 1.1 : 1 }}
        >
          IT
        </motion.span>
        <span className="text-muted-foreground">/</span>
        <motion.span
          className={`text-sm font-semibold ${language === 'en' ? 'text-primary' : 'text-muted-foreground'}`}
          animate={{ scale: language === 'en' ? 1.1 : 1 }}
        >
          EN
        </motion.span>
      </div>
    </motion.button>
  )
}
