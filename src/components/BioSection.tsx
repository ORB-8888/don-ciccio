import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface BioSectionProps {
  language: 'it' | 'en'
}

const content = {
  it: {
    title: 'La Mia Storia',
    bio: `Sono Don Ciccio, un artista palermitano che cerca di far conoscere la sua musica e di arrivare a più persone possibile attraverso l'arte, cercando di colpire con le parole. Faccio musica da qualche anno. Lo faccio perché sento il bisogno di esprimermi e di connettermi con più persone possibile, magari riuscendo anche a confortare qualcuno con le parole che scrivo, o allo stesso modo trovare conforto io stesso in quelle stesse parole. Perché? Perché mi piace che l'arte si diffonda il più possibile, e mi piace quando le persone si rivedono in quello che dico.`
  },
  en: {
    title: 'My Story',
    bio: `I'm Don Ciccio, a Palermitan artist trying to spread my music and reach as many people as possible through art, aiming to strike with words. I've been making music for a few years. I do it because I feel the need to express myself and connect with as many people as possible, maybe even comforting someone with the words I write, or finding comfort myself in those same words. Why? Because I love art spreading as much as possible, and I love when people see themselves in what I say.`
  }
}

export function BioSection({ language }: BioSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const text = content[language]
  const words = text.bio.split(' ')

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-8 md:px-16 py-32">
      <div className="max-w-4xl w-full">
        <motion.h2
          className="font-display text-5xl md:text-7xl text-center mb-16 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {text.title}
        </motion.h2>

        <div className="glassmorphic p-8 md:p-12 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary" />
          
          <motion.p className="text-lg md:text-xl leading-relaxed text-foreground/90 relative z-10">
            {words.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.3,
                  delay: index * 0.03,
                  ease: "easeOut"
                }}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <motion.div
            className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  )
}
