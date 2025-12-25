import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useCallback } from 'react'

// Declare YouTube API types
declare global {
  interface Window {
    YT: {
      Player: new (elementId: string, options: {
        videoId: string
        playerVars?: Record<string, number | string>
        events?: {
          onReady?: (event: { target: YTPlayer }) => void
          onStateChange?: (event: { data: number }) => void
        }
      }) => YTPlayer
      PlayerState: {
        ENDED: number
        PLAYING: number
        PAUSED: number
      }
    }
    onYouTubeIframeAPIReady: () => void
  }
}

interface YTPlayer {
  playVideo: () => void
  pauseVideo: () => void
  mute: () => void
  unMute: () => void
  isMuted: () => boolean
  setVolume: (volume: number) => void
  getVolume: () => number
  seekTo: (seconds: number, allowSeekAhead: boolean) => void
  destroy: () => void
}

interface VideoBackgroundProps {
  youtubeId: string
  isActive?: boolean
  isMuted?: boolean
  volume?: number
  onPlayerReady?: (player: YTPlayer) => void
  onVideoEnd?: () => void
}

// Load YouTube API once
let apiLoaded = false
const loadYouTubeAPI = (): Promise<void> => {
  return new Promise((resolve) => {
    if (apiLoaded && window.YT) {
      resolve()
      return
    }
    
    const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]')
    if (existingScript) {
      if (window.YT) {
        apiLoaded = true
        resolve()
      } else {
        window.onYouTubeIframeAPIReady = () => {
          apiLoaded = true
          resolve()
        }
      }
      return
    }

    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    const firstScriptTag = document.getElementsByTagName('script')[0]
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

    window.onYouTubeIframeAPIReady = () => {
      apiLoaded = true
      resolve()
    }
  })
}

export function VideoBackground({ youtubeId, isActive = true, isMuted = true, volume = 20, onPlayerReady, onVideoEnd }: VideoBackgroundProps) {
  const playerRef = useRef<YTPlayer | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const playerIdRef = useRef(`yt-player-${youtubeId}-${Date.now()}`)
  const isPlayerReady = useRef(false)
  // Store current mute/volume state in refs to access in callbacks
  const isMutedRef = useRef(isMuted)
  const volumeRef = useRef(volume)
  const onVideoEndRef = useRef(onVideoEnd)

  // Keep refs in sync with props
  useEffect(() => {
    isMutedRef.current = isMuted
    volumeRef.current = volume
    onVideoEndRef.current = onVideoEnd
  }, [isMuted, volume, onVideoEnd])

  const initPlayer = useCallback(async () => {
    await loadYouTubeAPI()
    
    if (!containerRef.current || playerRef.current) return

    const playerDiv = document.createElement('div')
    playerDiv.id = playerIdRef.current
    containerRef.current.appendChild(playerDiv)

    playerRef.current = new window.YT.Player(playerIdRef.current, {
      videoId: youtubeId,
      playerVars: {
        autoplay: 1,
        mute: 1,
        loop: 0, // Disable single video loop - we'll handle carousel loop
        controls: 0,
        showinfo: 0,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
      },
      events: {
        onReady: (event) => {
          const player = event.target
          player.playVideo()
          isPlayerReady.current = true
          
          // Apply current mute/volume state immediately after player is ready
          // This maintains consistency when switching videos
          if (isMutedRef.current) {
            player.mute()
          } else {
            player.unMute()
            player.setVolume(volumeRef.current)
          }
          
          onPlayerReady?.(player)
        },
        onStateChange: (event) => {
          // When video ends, go to next video in carousel
          if (event.data === window.YT.PlayerState.ENDED) {
            onVideoEndRef.current?.()
          }
        },
      },
    })
  }, [youtubeId, onPlayerReady])

  useEffect(() => {
    if (isActive) {
      initPlayer()
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
        playerRef.current = null
        isPlayerReady.current = false
      }
    }
  }, [isActive, initPlayer])

  // Update mute/volume when props change - without affecting video playback
  useEffect(() => {
    if (!playerRef.current || !isPlayerReady.current) return
    
    try {
      if (isMuted) {
        playerRef.current.mute()
      } else {
        playerRef.current.unMute()
        playerRef.current.setVolume(volume)
      }
    } catch (e) {
      // Player might not be fully ready yet
    }
  }, [isMuted, volume])

  if (!isActive) return null

  return (
    <motion.div 
      className="fixed inset-0 -z-10 overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
      <div
        ref={containerRef}
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto pointer-events-none [&>div]:!absolute [&>div]:!top-1/2 [&>div]:!left-1/2 [&>div]:!min-w-full [&>div]:!min-h-full [&>div]:!w-[177.78vh] [&>div]:!h-screen [&>div]:![transform:translate(-50%,-50%)_scale(1.2)] [&>iframe]:!w-full [&>iframe]:!h-full"
        style={{
          transform: 'translate(-50%, -50%) scale(1.2)',
          width: '177.78vh',
          height: '100vh',
          minWidth: '100%',
          minHeight: '56.25vw',
        }}
      />
    </motion.div>
  )
}

interface VideoCarouselProps {
  videos: string[]
  currentIndex: number
  isMuted?: boolean
  volume?: number
  onPlayerReady?: (player: YTPlayer) => void
  onVideoEnd?: () => void
}

export function VideoCarousel({ videos, currentIndex, isMuted = true, volume = 20, onPlayerReady, onVideoEnd }: VideoCarouselProps) {
  return (
    <AnimatePresence mode="wait">
      <VideoBackground 
        key={videos[currentIndex]} 
        youtubeId={videos[currentIndex]} 
        isActive={true}
        isMuted={isMuted}
        volume={volume}
        onPlayerReady={onPlayerReady}
        onVideoEnd={onVideoEnd}
      />
    </AnimatePresence>
  )
}

export type { YTPlayer }
