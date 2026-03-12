import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SpotifyLogo, InstagramLogo, YoutubeLogo, QrCode, X, Copy, Check, CaretLeft, CaretRight, SpeakerHigh, SpeakerSlash, Repeat, RepeatOnce } from '@phosphor-icons/react'
import { toast, Toaster } from 'sonner'
import { QRCodeSVG } from 'qrcode.react'
import { PreloadedVideoCarousel, type LoopMode } from '@/components/VideoBackground'
import { DCLogo } from '@/components/DCLogo'
import { PullToRefresh } from '@/components/PullToRefresh'

// YouTube video IDs for the background carousel
const backgroundVideos = [
  'x0s-dRuwKlI',
  '_RbfY437jCE',
  'qIg87yZLcJI',
  '6C3vW5dR2lo',
]

function App() {
  const [qrModalOpen, setQrModalOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [loopMode, setLoopMode] = useState<LoopMode>('all')
  const [videoReady, setVideoReady] = useState(false)

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % backgroundVideos.length)
  }

  const prevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + backgroundVideos.length) % backgroundVideos.length)
  }

  const websiteUrl = 'https://donciccio.live'
  const email = 'ddonciccio@gmail.com'

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl)
      setCopied(true)
      toast.success('Link copied!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy')
    }
  }

  const socialLinks = [
    {
      name: 'Spotify',
      url: 'https://open.spotify.com/artist/29ikaIXkgcZRv5LgQZwauv',
      icon: SpotifyLogo,
      color: 'hover:text-[#1DB954] hover:border-[#1DB954]/50',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/donciccio__/',
      icon: InstagramLogo,
      color: 'hover:text-[#E4405F] hover:border-[#E4405F]/50',
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@donciccio',
      icon: YoutubeLogo,
      color: 'hover:text-[#FF0000] hover:border-[#FF0000]/50',
    },
  ]

  return (
    <PullToRefresh>
      <div className="fixed inset-0 overflow-hidden bg-black">
      {/* Full-screen Video Background Carousel */}
      <PreloadedVideoCarousel 
        videos={backgroundVideos} 
        currentIndex={currentVideoIndex}
        isMuted={isMuted}
        loopMode={loopMode}
        onVideoEnd={nextVideo}
        onFirstVideoReady={() => setVideoReady(true)}
      />

      {/* Toast notifications */}
      <Toaster position="top-center" theme="dark" />

      {/* UI only renders after video is ready */}
      <AnimatePresence>
        {videoReady && (
          <>
          {/* Mute/Unmute Button - Top Left */}
          <motion.button
            onClick={() => setIsMuted(!isMuted)}
        className="fixed top-6 left-6 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white/80 hover:text-white hover:border-white/40 transition-all"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <SpeakerSlash className="w-6 h-6" weight="duotone" />
        ) : (
          <SpeakerHigh className="w-6 h-6" weight="duotone" />
        )}
      </motion.button>

      {/* Loop Mode Toggle - Top Center */}
      <motion.button
        onClick={() => setLoopMode(loopMode === 'all' ? 'one' : 'all')}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white/80 hover:text-white hover:border-white/40 transition-all"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={loopMode === 'all' ? 'Loop All Videos' : 'Loop Current Video'}
      >
        {loopMode === 'all' ? (
          <Repeat className="w-6 h-6" weight="duotone" />
        ) : (
          <RepeatOnce className="w-6 h-6" weight="duotone" />
        )}
      </motion.button>

      {/* Video Navigation - Left Button */}
      <motion.button
        onClick={prevVideo}
        className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-40 group"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Previous Video"
      >
        <div className="relative p-3 sm:p-4 bg-black/30 backdrop-blur-md border border-white/20 rounded-full text-white/60 group-hover:text-white group-hover:border-white/50 group-hover:bg-black/50 transition-all duration-300">
          <CaretLeft className="w-6 h-6 sm:w-8 sm:h-8" weight="bold" />
          {/* Animated ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/30"
            initial={{ scale: 1, opacity: 0 }}
            whileHover={{ scale: 1.3, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          {/* Pulse effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-white/10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.button>

      {/* Video Navigation - Right Button */}
      <motion.button
        onClick={nextVideo}
        className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-40 group"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Next Video"
      >
        <div className="relative p-3 sm:p-4 bg-black/30 backdrop-blur-md border border-white/20 rounded-full text-white/60 group-hover:text-white group-hover:border-white/50 group-hover:bg-black/50 transition-all duration-300">
          <CaretRight className="w-6 h-6 sm:w-8 sm:h-8" weight="bold" />
          {/* Animated ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/30"
            initial={{ scale: 1, opacity: 0 }}
            whileHover={{ scale: 1.3, opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          {/* Pulse effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-white/10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>
      </motion.button>

      {/* Video Indicator Dots */}
      <motion.div
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {backgroundVideos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentVideoIndex(index)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
              index === currentVideoIndex 
                ? 'bg-white w-6 sm:w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
            title={`Video ${index + 1}`}
          />
        ))}
      </motion.div>

      {/* QR Code Button - Top Right */}
      <motion.button
        onClick={() => setQrModalOpen(true)}
        className="fixed top-6 right-6 z-50 p-3 bg-black/50 backdrop-blur-md border border-white/20 rounded-full text-white/80 hover:text-white hover:border-white/40 transition-all"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Show QR Code"
      >
        <QrCode className="w-6 h-6" weight="duotone" />
      </motion.button>

      {/* Main Content - Centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
        {/* Minimalistic DC Logo */}
        <div className="mb-6">
          <DCLogo />
        </div>

        {/* Artist Name */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider mb-2"
          style={{ fontFamily: "'Bebas Neue', 'Anton', sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          DON CICCIO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg sm:text-xl text-white/60 tracking-[0.3em] uppercase mb-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          ARTISTA • PALERMO
        </motion.p>

        {/* Social Links */}
        <motion.div
          className="flex items-center gap-4 sm:gap-6 mb-6"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white/80 transition-all ${social.color}`}
              whileHover={{ scale: 1.15, y: -5 }}
              whileTap={{ scale: 0.95 }}
              title={social.name}
            >
              <social.icon className="w-7 h-7 sm:w-8 sm:h-8" weight="fill" />
            </motion.a>
          ))}
        </motion.div>

        {/* Email */}
        <motion.a
          href={`mailto:${email}`}
          className="text-sm sm:text-base text-white/50 hover:text-white/80 tracking-wide transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          {email}
        </motion.a>
      </div>

      {/* Footer - Bottom Center */}
      <motion.footer
        className="fixed bottom-0 left-0 right-0 z-10 text-center pb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <p className="text-xs sm:text-sm text-white/40 tracking-wide mb-2">
            Don Ciccio | 2026 © All rights reserved.
        </p>
        <p className="mx-auto w-fit whitespace-nowrap text-[11px] tracking-wide text-white/70 min-[380px]:text-xs sm:text-sm">
          Designed & Developed by{' '}
          <a
            href="https://www.linkedin.com/in/g-orbeliani/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors duration-300 hover:brightness-125"
            style={{ color: 'oklch(0.65 0.18 260)' }}
          >
            Giorgi Orbeliani
          </a>
          {' '}·{' '}
          <a
            href="https://expl.one"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold tracking-wider transition-colors duration-300 hover:brightness-125"
            style={{ color: 'oklch(0.65 0.18 310)' }}
          >
            EXPL.ONE
          </a>
        </p>
      </motion.footer>
          </>
        )}
      </AnimatePresence>

      {/* QR Code Modal */}
      <AnimatePresence>
        {qrModalOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQrModalOpen(false)}
            />

            {/* Modal */}
            <motion.div
              className="fixed top-1/2 left-1/2 z-50 w-[90vw] max-w-sm bg-black/90 border border-white/20 rounded-2xl p-6 sm:p-8"
              initial={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
              animate={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
              exit={{ opacity: 0, scale: 0.9, x: '-50%', y: '-50%' }}
            >
              {/* Close Button */}
              <button
                onClick={() => setQrModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" weight="bold" />
              </button>

              {/* QR Code */}
              <div className="flex flex-col items-center">
                <h3 className="text-lg font-semibold text-white mb-4 tracking-wide">
                  SCAN TO VISIT
                </h3>
                <div className="bg-white p-4 rounded-xl mb-6">
                  <QRCodeSVG
                    value={websiteUrl}
                    size={180}
                    level="H"
                    includeMargin={false}
                  />
                </div>

                {/* Copy Link Button */}
                <button
                  onClick={copyLink}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white text-sm transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" weight="bold" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" weight="bold" />
                      Copy Link
                    </>
                  )}
                </button>

                <p className="mt-4 text-xs text-white/40 text-center break-all">
                  {websiteUrl}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
    </PullToRefresh>
  )
}

export default App
