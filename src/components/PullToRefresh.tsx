import { useState, useRef, useCallback, useEffect } from 'react'

interface PullToRefreshProps {
  children: React.ReactNode
  onRefresh?: () => void
  threshold?: number
}

export function PullToRefresh({ 
  children, 
  onRefresh,
  threshold = 60 // Shorter threshold - easier to trigger
}: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isPulling, setIsPulling] = useState(false)
  const startY = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const progress = Math.min(pullDistance / threshold, 1)
  const shouldRefresh = progress >= 1

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (window.scrollY === 0 && !isRefreshing) {
      startY.current = e.touches[0].clientY
      setIsPulling(true)
    }
  }, [isRefreshing])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isPulling || isRefreshing) return

    const currentY = e.touches[0].clientY
    const diff = currentY - startY.current

    if (diff > 0) {
      const resistance = 0.5 // Less resistance for easier pull
      const resistedDiff = diff * resistance
      setPullDistance(Math.min(resistedDiff, threshold * 1.3))
      
      if (diff > 5) {
        e.preventDefault()
      }
    }
  }, [isPulling, isRefreshing, threshold])

  const handleTouchEnd = useCallback(() => {
    if (!isPulling) return

    if (shouldRefresh && !isRefreshing) {
      setIsRefreshing(true)
      setPullDistance(40)
      
      if (onRefresh) {
        onRefresh()
      } else {
        setTimeout(() => {
          window.location.reload()
        }, 300)
      }
    } else {
      setPullDistance(0)
    }
    
    setIsPulling(false)
  }, [isPulling, shouldRefresh, isRefreshing, onRefresh])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleTouchStart, handleTouchMove, handleTouchEnd])

  // Simple dot indicator
  const dotOpacity = pullDistance > 5 || isRefreshing ? 1 : 0
  const dotScale = isRefreshing ? 1 : (0.5 + progress * 0.5)
  const dotY = 70 + Math.min(pullDistance * 0.3, 20)

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Minimal dot indicator */}
      <div
        className="fixed left-1/2 z-[60] pointer-events-none"
        style={{
          transform: `translateX(-50%) translateY(${dotY}px)`,
          opacity: dotOpacity,
          transition: isPulling ? 'none' : 'all 0.2s ease-out',
        }}
      >
        <div
          className="relative flex items-center justify-center"
          style={{
            transform: `scale(${dotScale})`,
            transition: isPulling ? 'transform 0.05s ease-out' : 'transform 0.2s ease-out',
          }}
        >
          {/* Simple circle that fills */}
          <div 
            className="w-8 h-8 rounded-full border-2 border-white/40 flex items-center justify-center"
            style={{
              background: shouldRefresh || isRefreshing 
                ? 'rgba(255, 255, 255, 0.2)' 
                : `conic-gradient(rgba(255, 255, 255, 0.3) ${progress * 360}deg, transparent 0deg)`,
            }}
          >
            {/* Inner dot */}
            <div 
              className="w-2 h-2 rounded-full bg-white"
              style={{
                opacity: shouldRefresh || isRefreshing ? 1 : 0.6,
                transform: isRefreshing ? 'scale(1.2)' : 'scale(1)',
                animation: isRefreshing ? 'pulse 0.6s ease-in-out infinite' : 'none',
              }}
            />
          </div>
        </div>
      </div>

      {/* Pulse animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
        }
      `}</style>

      {children}
    </div>
  )
}
