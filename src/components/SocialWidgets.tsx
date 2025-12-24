import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { InstagramLogo, YoutubeLogo, SpotifyLogo, CaretLeft, CaretRight } from '@phosphor-icons/react'

interface SocialWidgetsProps {
  language: 'it' | 'en'
}

const content = {
  it: {
    title: 'Connettiti',
    youtube: 'Ultimo Video',
    instagram: 'Instagram',
    spotify: 'Ascolta su Spotify',
    viewMore: 'Vedi altro',
    loading: 'Caricamento...',
    error: 'Impossibile caricare i post'
  },
  en: {
    title: 'Connect',
    youtube: 'Latest Video',
    instagram: 'Instagram',
    spotify: 'Listen on Spotify',
    viewMore: 'View more',
    loading: 'Loading...',
    error: 'Unable to load posts'
  }
}

const instagramPostUrls = [
  'https://www.instagram.com/reel/DDi4HLmsC_m/',
  'https://www.instagram.com/reel/DDYIbN5s06w/',
  'https://www.instagram.com/reel/DC4GBPFsFFC/',
  'https://www.instagram.com/reel/DCsE9gcoJ1r/',
]

interface InstagramPost {
  url: string
}

export function SocialWidgets({ language }: SocialWidgetsProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const text = content[language]
  const [currentIndex, setCurrentIndex] = useState(0)
  
  // Use Instagram post URLs directly with iframe embeds
  const instagramPosts: InstagramPost[] = instagramPostUrls.map(url => ({ url }))

  useEffect(() => {
    // Load Instagram embed script
    const script = document.createElement('script')
    script.src = 'https://www.instagram.com/embed.js'
    script.async = true
    document.body.appendChild(script)
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  const nextSlide = () => {
    if (instagramPosts.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % instagramPosts.length)
    }
  }

  const prevSlide = () => {
    if (instagramPosts.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + instagramPosts.length) % instagramPosts.length)
    }
  }

  return (
    <section id="music" ref={ref} className="min-h-screen flex items-center justify-center px-8 md:px-16 py-32">
      <div className="max-w-7xl w-full space-y-20">
        <motion.h2
          className="font-display text-5xl md:text-7xl text-center gradient-text"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {text.title}
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <YoutubeLogo size={48} weight="fill" className="text-accent" />
              <h3 className="font-display text-3xl md:text-4xl">{text.youtube}</h3>
            </div>
            
            <div className="glassmorphic rounded-lg overflow-hidden relative group">
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/6C3vW5dR2lo?autoplay=1&mute=1&loop=1&playlist=6C3vW5dR2lo&controls=1&modestbranding=1"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: 'none' }}
                />
              </div>
              <motion.div
                className="absolute inset-0 pointer-events-none border-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>

            <motion.a
              href="https://www.youtube.com/@donciccio/featured"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 px-8 py-4 glassmorphic rounded-lg hover:bg-accent/10 transition-all w-full justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <YoutubeLogo size={24} weight="fill" className="text-accent" />
              <span className="font-display text-xl">{text.viewMore}</span>
              <motion.div
                className="absolute inset-0 rounded-lg border border-accent opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </motion.a>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <InstagramLogo size={48} weight="fill" className="text-primary" />
              <h3 className="font-display text-3xl md:text-4xl">{text.instagram}</h3>
            </div>

            <div className="glassmorphic rounded-lg overflow-hidden relative">
              <div className="aspect-square w-full relative overflow-hidden">
                {instagramPosts.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center p-8">
                      <InstagramLogo size={80} weight="fill" className="text-primary mx-auto mb-4 opacity-50" />
                      <p className="text-sm text-muted-foreground">{text.error}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <motion.div
                      className="flex h-full"
                      animate={{ x: `-${currentIndex * 100}%` }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                      {instagramPosts.map((post, index) => (
                        <div key={index} className="min-w-full h-full flex items-center justify-center bg-card/30">
                          <iframe
                            src={`${post.url}embed/?cr=1&v=14&wp=540`}
                            className="w-full h-full"
                            style={{ border: 'none', minHeight: '400px' }}
                            allowFullScreen
                            loading="lazy"
                            scrolling="no"
                          />
                        </div>
                      ))}
                    </motion.div>

                    {instagramPosts.length > 1 && (
                      <>
                        <button
                          onClick={prevSlide}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glassmorphic flex items-center justify-center hover:bg-primary/20 transition-colors z-10"
                          aria-label="Previous"
                        >
                          <CaretLeft size={24} weight="bold" />
                        </button>

                        <button
                          onClick={nextSlide}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glassmorphic flex items-center justify-center hover:bg-primary/20 transition-colors z-10"
                          aria-label="Next"
                        >
                          <CaretRight size={24} weight="bold" />
                        </button>

                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {instagramPosts.map((_, index) => (
                            <button
                              key={index}
                              onClick={() => setCurrentIndex(index)}
                              className={`w-2 h-2 rounded-full transition-all ${
                                index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/50'
                              }`}
                              aria-label={`Go to slide ${index + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>

            <motion.a
              href="https://www.instagram.com/donciccio__/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 px-8 py-4 glassmorphic rounded-lg hover:bg-primary/10 transition-all w-full justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <InstagramLogo size={24} weight="fill" className="text-primary" />
              <span className="font-display text-xl">{text.viewMore}</span>
              <motion.div
                className="absolute inset-0 rounded-lg border border-primary opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-4 justify-center">
            <SpotifyLogo size={48} weight="fill" style={{ color: 'oklch(0.65 0.15 145)' }} />
            <h3 className="font-display text-3xl md:text-4xl">{text.spotify}</h3>
          </div>

          <div className="glassmorphic rounded-lg overflow-hidden">
            <div className="aspect-[2/1] w-full max-w-4xl mx-auto">
              <iframe
                className="w-full h-full"
                src="https://open.spotify.com/embed/artist/29ikaIXkgcZRv5LgQZwauv?utm_source=generator&theme=0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ border: 'none' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
