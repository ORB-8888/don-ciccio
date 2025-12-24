import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useKV } from '@github/spark/hooks'
import { Copy, Check, SpotifyLogo } from '@phosphor-icons/react'
import { toast, Toaster } from 'sonner'
import { QRCodeSVG } from 'qrcode.react'
import logoImage from '@/assets/images/doncicciologo.png'

function App() {
  const [language, setLanguage] = useKV<'it' | 'en'>('language', 'it')
  const { scrollYProgress } = useScroll()
  const [copied, setCopied] = useState(false)
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9])
  const videoOpacity = useTransform(scrollYProgress, [0, 0.3], [0.7, 0])

  const currentLanguage = language || 'it'

  const content = {
    it: {
      subtitle: 'ARTISTA',
      location: 'PALERMO',
      scrollDown: 'Scorri per scoprire',
      // Reworked Italian text for better flow - telling a cohesive story
      intro: 'DON CICCIO',
      tagline: 'La voce di Palermo',
      mission1: 'Trasformo',
      mission2: 'emozioni in musica',
      mission3: 'e parole in',
      mission4: 'connessioni',
      passion1: 'Ogni canzone',
      passion2: 'è un ponte',
      passion3: 'tra me e te',
      vision1: 'L\'arte non ha confini',
      vision2: 'La musica unisce',
      vision3: 'Le parole restano',
      spotify: 'ASCOLTA LA MIA MUSICA',
      email: 'COLLABORAZIONI',
      qr: 'CONDIVIDI',
      copied: 'Email copiata!',
    },
    en: {
      subtitle: 'ARTIST',
      location: 'PALERMO',
      scrollDown: 'Scroll to discover',
      intro: 'DON CICCIO',
      tagline: 'The voice of Palermo',
      mission1: 'I transform',
      mission2: 'emotions into music',
      mission3: 'and words into',
      mission4: 'connections',
      passion1: 'Every song',
      passion2: 'is a bridge',
      passion3: 'between me and you',
      vision1: 'Art has no boundaries',
      vision2: 'Music unites',
      vision3: 'Words remain',
      spotify: 'LISTEN TO MY MUSIC',
      email: 'COLLABORATIONS',
      qr: 'SHARE',
      copied: 'Email copied!',
    }
  }

  const text = content[currentLanguage]
  const email = 'ddonciccio@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      toast.success(text.copied)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy')
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Video Background - Hero Section */}
      {/* NOTE: YouTube embeds don't work as backgrounds due to their restrictions (Error 153) */}
      {/* To use a video background, you need to: */}
      {/* 1. Download the video from YouTube */}
      {/* 2. Upload it to your S3 bucket or put in /src/assets/videos/ */}
      {/* 3. Uncomment the video element below and update the src */}
      <motion.div 
        className="fixed inset-0 z-0 overflow-hidden"
        style={{ opacity: videoOpacity }}
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
        {/* Self-hosted video - uncomment when you have the video file */}
        {/* 
        <video
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://don-ciccio.s3.eu-central-1.amazonaws.com/background-video.mp4" type="video/mp4" />
        </video>
        */}
        {/* Fallback: Animated gradient background until video is ready */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/20"
          animate={{
            background: [
              'linear-gradient(135deg, oklch(0.13 0.02 285) 0%, oklch(0.15 0.03 285) 50%, oklch(0.18 0.08 195) 100%)',
              'linear-gradient(135deg, oklch(0.15 0.03 285) 0%, oklch(0.13 0.02 285) 50%, oklch(0.20 0.10 25) 100%)',
              'linear-gradient(135deg, oklch(0.13 0.02 285) 0%, oklch(0.15 0.03 285) 50%, oklch(0.18 0.08 195) 100%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none z-5">
        <motion.div 
          className="absolute top-20 -right-40 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, oklch(0.82 0.15 195 / 0.2), transparent)' }}
          animate={{
            scale: [1, 1.3, 1],
            x: [-20, 40, -20],
            y: [-10, 30, -10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, oklch(0.55 0.25 25 / 0.15), transparent)' }}
          animate={{
            scale: [1, 1.4, 1],
            x: [20, -30, 20],
            y: [10, -20, 10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Language Toggle */}
      <motion.button
        onClick={() => setLanguage(currentLanguage === 'it' ? 'en' : 'it')}
        className="fixed top-8 right-8 z-50 glassmorphic px-6 py-3 rounded-full font-display text-lg hover:bg-primary/20 transition-all backdrop-blur-md"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
      >
        {currentLanguage === 'it' ? 'EN' : 'IT'}
      </motion.button>

      <div className="relative z-10">
        {/* Hero Section with Video Background */}
        <section className="min-h-screen flex flex-col items-center justify-center px-8 relative">
          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="w-full max-w-5xl text-center"
          >
            {/* Logo */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-48 h-48 md:w-64 md:h-64 rounded-full glassmorphic flex items-center justify-center relative group overflow-hidden backdrop-blur-lg"
                whileHover={{ scale: 1.05 }}
                animate={{
                  boxShadow: [
                    '0 0 40px oklch(0.82 0.15 195 / 0.3)',
                    '0 0 80px oklch(0.55 0.25 25 / 0.4)',
                    '0 0 40px oklch(0.82 0.15 195 / 0.3)',
                  ]
                }}
                transition={{
                  duration: 3,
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
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ opacity: 0.4 }}
                />
                <motion.div
                  className="absolute inset-2 rounded-full border border-accent"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{ opacity: 0.3 }}
                />
              </motion.div>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.h1 
                className="font-display text-7xl md:text-9xl lg:text-[12rem] gradient-text mb-4 drop-shadow-2xl"
                animate={{
                  textShadow: [
                    '0 0 30px oklch(0.82 0.15 195 / 0.5)',
                    '0 0 60px oklch(0.55 0.25 25 / 0.5)',
                    '0 0 30px oklch(0.82 0.15 195 / 0.5)',
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                DON CICCIO
              </motion.h1>
              <motion.div 
                className="flex items-center justify-center gap-6 text-2xl md:text-4xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <motion.span 
                  className="font-passion text-primary glow-cyan"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {text.subtitle}
                </motion.span>
                <motion.span 
                  className="text-muted-foreground"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  •
                </motion.span>
                <motion.span 
                  className="font-righteous text-accent"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  {text.location}
                </motion.span>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <motion.p 
                className="text-sm text-muted-foreground uppercase tracking-widest"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {text.scrollDown}
              </motion.p>
              <motion.div
                className="w-6 h-10 rounded-full border-2 border-primary/50 flex justify-center pt-2"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <motion.div
                  className="w-1.5 h-3 bg-primary rounded-full"
                  animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Bio Section - Energetic Animations */}
        <BioSection text={text} />

        {/* Spotify Section */}
        <SpotifySection text={text} />

        {/* Contact Section */}
        <ContactSection 
          text={text} 
          email={email}
          copied={copied}
          copyEmail={copyEmail}
        />
      </div>

      <Toaster />
    </div>
  )
}

function BioSection({ text }: { text: any }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.1 })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -50])
  const y3 = useTransform(scrollYProgress, [0, 1], [50, -150])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-5, 5])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -5])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9])

  return (
    <section ref={ref} className="min-h-[200vh] py-32 px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto sticky top-0 h-screen flex items-center">
        <div className="w-full space-y-32">
          {/* Mission Statement */}
          <motion.div
            style={{ y: y1, rotate: rotate1 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            >
              <motion.span 
                className="font-passion text-5xl md:text-8xl text-accent inline-block"
                animate={isInView ? { 
                  rotate: [0, -3, 3, 0],
                  scale: [1, 1.05, 1]
                } : {}}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {text.mission1}
              </motion.span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -200 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
            >
              <span className="font-montserrat text-4xl md:text-7xl font-black gradient-text block mt-4">
                {text.mission2}
              </span>
            </motion.div>
          </motion.div>

          {/* Bridge text */}
          <motion.div
            style={{ y: y2, rotate: rotate2, scale }}
            className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8"
          >
            <motion.span
              className="font-righteous text-3xl md:text-6xl text-primary"
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileInView={{
                textShadow: [
                  '0 0 20px oklch(0.82 0.15 195 / 0)',
                  '0 0 40px oklch(0.82 0.15 195 / 0.8)',
                  '0 0 20px oklch(0.82 0.15 195 / 0)',
                ]
              }}
            >
              {text.mission3}
            </motion.span>
            <motion.span
              className="font-anton text-5xl md:text-9xl text-outline"
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6, type: "spring", bounce: 0.5 }}
            >
              {text.mission4}
            </motion.span>
          </motion.div>

          {/* Passion Statement */}
          <motion.div
            style={{ y: y3 }}
            className="text-right pr-0 md:pr-24"
          >
            <motion.div
              className="inline-block"
              initial={{ opacity: 0, x: 200 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <motion.p 
                className="font-display text-4xl md:text-6xl gradient-text-2"
                animate={isInView ? {
                  y: [0, -10, 0],
                } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                {text.passion1}
              </motion.p>
              <motion.p 
                className="font-passion text-5xl md:text-8xl text-accent mt-2"
                animate={isInView ? {
                  scale: [1, 1.02, 1],
                  rotate: [0, 1, 0, -1, 0]
                } : {}}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {text.passion2}
              </motion.p>
              <motion.p 
                className="font-montserrat text-3xl md:text-5xl font-black text-primary mt-4"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 }}
              >
                {text.passion3}
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Vision - appears as you scroll further */}
      <div className="h-screen flex items-center justify-center">
        <motion.div
          className="text-center space-y-8"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1 }}
        >
          <motion.p
            className="font-righteous text-3xl md:text-5xl text-muted-foreground"
            whileInView={{ 
              opacity: [0.5, 1, 0.5],
              x: [-20, 0, 20, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {text.vision1}
          </motion.p>
          <motion.p
            className="font-passion text-5xl md:text-8xl gradient-text"
            whileInView={{ 
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {text.vision2}
          </motion.p>
          <motion.p
            className="font-anton text-6xl md:text-9xl text-outline"
            whileInView={{ 
              letterSpacing: ['0em', '0.1em', '0em'],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            {text.vision3}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

function SpotifySection({ text }: { text: any }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="py-32 px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div 
            className="flex items-center justify-center gap-6 mb-8"
            whileInView={{
              scale: [1, 1.02, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <SpotifyLogo size={80} weight="fill" style={{ color: 'oklch(0.65 0.15 145)' }} />
            </motion.div>
            <h2 className="font-righteous text-5xl md:text-7xl gradient-text">
              {text.spotify}
            </h2>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glassmorphic rounded-2xl overflow-hidden max-w-4xl mx-auto"
          whileHover={{ scale: 1.02 }}
        >
          <div className="aspect-[2/1] w-full">
            <iframe
              className="w-full h-full"
              src="https://open.spotify.com/embed/artist/29ikaIXkgcZRv5LgQZwauv?utm_source=generator&theme=0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ border: 'none' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ContactSection({ text, email, copied, copyEmail }: any) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="min-h-screen py-32 px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
            className="space-y-8"
          >
            <div>
              <motion.h3 
                className="font-anton text-5xl md:text-7xl text-outline mb-6"
                whileInView={{
                  textShadow: [
                    '0 0 0px transparent',
                    '0 0 30px oklch(0.82 0.15 195 / 0.5)',
                    '0 0 0px transparent',
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {text.email}
              </motion.h3>
              <motion.button
                onClick={copyEmail}
                className="w-full glassmorphic p-8 rounded-lg border-2 border-primary/30 hover:border-primary transition-all group"
                whileHover={{ scale: 1.02, borderColor: 'oklch(0.82 0.15 195)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-medium break-all">
                    {email}
                  </span>
                  <motion.div
                    animate={{ rotate: copied ? 360 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {copied ? (
                      <Check size={32} weight="bold" className="text-primary" />
                    ) : (
                      <Copy size={32} className="text-primary" />
                    )}
                  </motion.div>
                </div>
                <p className="text-sm text-muted-foreground text-left">
                  Click to copy
                </p>
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="space-y-8"
          >
            <div>
              <motion.h3 
                className="font-passion text-5xl md:text-7xl gradient-text-2 mb-6"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                {text.qr}
              </motion.h3>
              <div className="glassmorphic p-12 rounded-lg flex flex-col items-center justify-center">
                <motion.div
                  className="bg-foreground p-6 rounded-lg mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <QRCodeSVG
                    value={window.location.href}
                    size={240}
                    level="H"
                    includeMargin={true}
                  />
                </motion.div>
                <p className="text-sm text-muted-foreground text-center">
                  Use your phone camera
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 text-center"
        >
          <motion.p 
            className="font-display text-2xl uppercase tracking-[0.3em] text-muted-foreground mb-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Don Ciccio © 2024
          </motion.p>
          <p className="text-sm text-muted-foreground/60">
            Palermo, Italia
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default App
