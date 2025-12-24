import { motion, AnimatePresence } from 'framer-motion'

interface VideoBackgroundProps {
  youtubeId: string
  isActive?: boolean
}

export function VideoBackground({ youtubeId, isActive = true }: VideoBackgroundProps) {
  if (!isActive) return null

  return (
    <motion.div 
      className="fixed inset-0 -z-10 overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-black/40 z-10" />
      <iframe
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto pointer-events-none"
        style={{
          transform: 'translate(-50%, -50%) scale(1.2)',
          aspectRatio: '16/9',
          width: '177.78vh',
          height: '100vh',
          minWidth: '100%',
          minHeight: '56.25vw',
        }}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&start=0&enablejsapi=1&origin=${window.location.origin}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        title="Background Video"
        loading="eager"
      />
    </motion.div>
  )
}

interface VideoCarouselProps {
  videos: string[]
  currentIndex: number
}

export function VideoCarousel({ videos, currentIndex }: VideoCarouselProps) {
  return (
    <AnimatePresence mode="wait">
      <VideoBackground 
        key={videos[currentIndex]} 
        youtubeId={videos[currentIndex]} 
        isActive={true} 
      />
    </AnimatePresence>
  )
}
