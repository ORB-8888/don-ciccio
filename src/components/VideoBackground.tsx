import { motion } from 'framer-motion'
import { useEffect, useRef, useCallback, useState } from 'react'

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
        BUFFERING: number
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

// Load YouTube API once
let apiLoaded = false
let apiLoadPromise: Promise<void> | null = null

const loadYouTubeAPI = (): Promise<void> => {
  if (apiLoadPromise) return apiLoadPromise
  
  apiLoadPromise = new Promise((resolve) => {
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
  
  return apiLoadPromise
}

type LoopMode = 'one' | 'all'

interface PreloadedVideoCarouselProps {
  videos: string[]
  currentIndex: number
  isMuted?: boolean
  loopMode?: LoopMode
  onVideoEnd?: () => void
  onFirstVideoReady?: () => void
}

export function PreloadedVideoCarousel({ 
  videos, 
  currentIndex, 
  isMuted = true, 
  loopMode = 'all',
  onVideoEnd,
  onFirstVideoReady
}: PreloadedVideoCarouselProps) {
  const playersRef = useRef<Map<number, YTPlayer>>(new Map())
  const containersRef = useRef<Map<number, HTMLDivElement>>(new Map())
  const readyStatesRef = useRef<Map<number, boolean>>(new Map())
  const [firstVideoReady, setFirstVideoReady] = useState(false)
  const [allLoaded, setAllLoaded] = useState(false)
  const backgroundLoadingStarted = useRef(false)
  
  // Store props in refs for callbacks
  const isMutedRef = useRef(isMuted)
  const loopModeRef = useRef(loopMode)
  const currentIndexRef = useRef(currentIndex)
  const onVideoEndRef = useRef(onVideoEnd)
  const onFirstVideoReadyRef = useRef(onFirstVideoReady)

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  useEffect(() => {
    loopModeRef.current = loopMode
  }, [loopMode])

  useEffect(() => {
    currentIndexRef.current = currentIndex
  }, [currentIndex])

  useEffect(() => {
    onVideoEndRef.current = onVideoEnd
  }, [onVideoEnd])

  useEffect(() => {
    onFirstVideoReadyRef.current = onFirstVideoReady
  }, [onFirstVideoReady])

  // Create a single player
  const createPlayer = useCallback((videoId: string, index: number, autoplay: boolean) => {
    const container = containersRef.current.get(index)
    if (!container || playersRef.current.has(index)) return

    const playerId = `yt-player-${videoId}-${index}`
    const playerDiv = document.createElement('div')
    playerDiv.id = playerId
    container.appendChild(playerDiv)

    const player = new window.YT.Player(playerId, {
      videoId,
      playerVars: {
        autoplay: autoplay ? 1 : 0,
        mute: 1, // Always start muted (required for autoplay)
        loop: 0,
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
          const p = event.target
          readyStatesRef.current.set(index, true)
          
          if (index === 0) {
            // First video is ready - start playing immediately
            p.playVideo()
            p.setVolume(100)
            if (!isMutedRef.current) {
              p.unMute()
            }
            setFirstVideoReady(true)
            onFirstVideoReadyRef.current?.()
          } else {
            // Background video - preload by playing briefly then pause
            p.mute()
            p.playVideo()
            setTimeout(() => {
              if (index !== currentIndexRef.current) {
                p.pauseVideo()
              }
            }, 1500) // Buffer a bit more for smoother transitions
          }
          
          // Check if all loaded
          if (readyStatesRef.current.size === videos.length) {
            setAllLoaded(true)
          }
        },
        onStateChange: (event) => {
          // Only handle end state for current video
          if (index !== currentIndexRef.current) return
          
          if (event.data === window.YT.PlayerState.ENDED) {
            if (loopModeRef.current === 'one') {
              // Loop single video
              const p = playersRef.current.get(index)
              p?.seekTo(0, true)
              p?.playVideo()
            } else {
              // Go to next video
              onVideoEndRef.current?.()
            }
          }
        },
      },
    })

    playersRef.current.set(index, player)
  }, [videos.length])

  // Initialize first video immediately
  const initFirstVideo = useCallback(async () => {
    await loadYouTubeAPI()
    createPlayer(videos[0], 0, true)
  }, [videos, createPlayer])

  // Load remaining videos in background (after first video is playing)
  const loadBackgroundVideos = useCallback(async () => {
    if (backgroundLoadingStarted.current) return
    backgroundLoadingStarted.current = true

    await loadYouTubeAPI()
    
    // Small delay to ensure first video is smoothly playing
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Load remaining videos one by one with small delays to avoid bandwidth competition
    for (let i = 1; i < videos.length; i++) {
      createPlayer(videos[i], i, false)
      // Small delay between each to prioritize first video playback
      await new Promise(resolve => setTimeout(resolve, 300))
    }
  }, [videos, createPlayer])

  // Step 1: Load first video on mount
  useEffect(() => {
    initFirstVideo()

    return () => {
      playersRef.current.forEach((player) => {
        try {
          player.destroy()
        } catch (e) {
          // Ignore
        }
      })
      playersRef.current.clear()
      readyStatesRef.current.clear()
      backgroundLoadingStarted.current = false
    }
  }, [initFirstVideo])

  // Step 2: Once first video is ready and playing, load the rest in background
  useEffect(() => {
    if (firstVideoReady) {
      loadBackgroundVideos()
    }
  }, [firstVideoReady, loadBackgroundVideos])

  // Handle video switching - only when currentIndex changes
  useEffect(() => {
    // For first video, we need it ready; for others we need all loaded
    const targetPlayer = playersRef.current.get(currentIndex)
    if (!targetPlayer) return
    if (currentIndex !== 0 && !allLoaded) return

    videos.forEach((_, index) => {
      const player = playersRef.current.get(index)
      if (!player) return

      try {
        if (index === currentIndex) {
          // Active video: play from start, set volume, handle mute
          player.seekTo(0, true)
          player.playVideo()
          player.setVolume(100)
          if (isMutedRef.current) {
            player.mute()
          } else {
            player.unMute()
          }
        } else if (readyStatesRef.current.get(index)) {
          // Inactive (only if ready): pause and mute
          player.pauseVideo()
          player.mute()
        }
      } catch (e) {
        // Player might not be ready
      }
    })
  }, [currentIndex, allLoaded, videos, firstVideoReady])

  // Handle mute toggle for active video only
  useEffect(() => {
    const player = playersRef.current.get(currentIndex)
    if (!player || !readyStatesRef.current.get(currentIndex)) return

    try {
      if (isMuted) {
        player.mute()
      } else {
        player.unMute()
        player.setVolume(100)
      }
    } catch (e) {
      // Ignore
    }
  }, [isMuted, currentIndex])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
      
      {videos.map((videoId, index) => (
        <motion.div
          key={videoId}
          ref={(el) => {
            if (el) containersRef.current.set(index, el)
          }}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto pointer-events-none [&>div]:!absolute [&>div]:!top-1/2 [&>div]:!left-1/2 [&>div]:!min-w-full [&>div]:!min-h-full [&>div]:!w-[177.78vh] [&>div]:!h-screen [&>div]:![transform:translate(-50%,-50%)_scale(1.2)] [&>iframe]:!w-full [&>iframe]:!h-full"
          style={{
            transform: 'translate(-50%, -50%) scale(1.2)',
            width: '177.78vh',
            height: '100vh',
            minWidth: '100%',
            minHeight: '56.25vw',
            zIndex: index === currentIndex ? 1 : 0,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentIndex ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        />
      ))}
    </div>
  )
}

export type { YTPlayer, LoopMode }
