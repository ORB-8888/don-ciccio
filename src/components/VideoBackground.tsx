import { useEffect, useRef } from 'react'

interface VideoBackgroundProps {
  videoSrc?: string
  youtubeId?: string
}

export function VideoBackground({ videoSrc, youtubeId }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current && videoSrc) {
      const video = videoRef.current
      if ('preservesPitch' in video) {
        video.preservesPitch = false
      }
      video.play().catch(() => {})
    }
  }, [videoSrc])

  // YouTube embed version
  if (youtubeId) {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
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
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&fs=0&iv_load_policy=3`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          title="Background Video"
        />
      </div>
    )
  }

  // Local video version
  if (videoSrc) {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover"
          style={{
            transform: 'translate(-50%, -50%) translateZ(0)',
            willChange: 'transform',
            backfaceVisibility: 'hidden',
            contain: 'strict',
          }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>
    )
  }

  // Fallback gradient
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-gray-900 to-black" />
  )
}
