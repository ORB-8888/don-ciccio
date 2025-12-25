import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowClockwise } from '@phosphor-icons/react'

interface PullToRefreshProps {
  children: React.ReactNode
  onRefresh?: () => void
  threshold?: number // Pull distance needed to trigger refresh
}

export function PullToRefresh({ 
  children, 
  onRefresh,
  threshold = 120 
}: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isPulling, setIsPulling] = useState(false)
  const startY = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const progress = Math.min(pullDistance / threshold, 1)
  const shouldRefresh = progress >= 1

  const handleTouchStart = useCallback((e: TouchEvent) => {
    // Only start pull if at top of page
    if (window.scrollY === 0 && !isRefreshing) {
      startY.current = e.touches[0].clientY
      setIsPulling(true)
    }
  }, [isRefreshing])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isPulling || isRefreshing) return

    const currentY = e.touches[0].clientY
    const diff = currentY - startY.current

    // Only allow pulling down, with resistance
    if (diff > 0) {
      // Apply resistance - the further you pull, the harder it gets
      const resistance = 0.4
      const resistedDiff = diff * resistance
      setPullDistance(Math.min(resistedDiff, threshold * 1.5))
      
      // Prevent default scroll behavior when pulling
      if (diff > 10) {
        e.preventDefault()
      }
    }
  }, [isPulling, isRefreshing, threshold])

  const handleTouchEnd = useCallback(() => {
    if (!isPulling) return

    if (shouldRefresh && !isRefreshing) {
      setIsRefreshing(true)
      setPullDistance(60) // Keep indicator visible during refresh
      
      // Trigger refresh
      if (onRefresh) {
        onRefresh()
      } else {
        // Default: reload page after animation
        setTimeout(() => {
          window.location.reload()
        }, 500)
      }
    } else {
      // Reset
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

  // Circle SVG parameters
  const size = 36
  const strokeWidth = 3
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Pull to refresh indicator - positioned below the loop button */}
      <AnimatePresence>
        {(pullDistance > 10 || isRefreshing) && (
          <motion.div
            className="fixed left-1/2 -translate-x-1/2 z-[60] flex items-center justify-center"
            style={{ top: 70 }} // Below the loop button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: Math.min(pullDistance * 0.5, 40)
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative p-2 bg-black/70 backdrop-blur-md border border-white/30 rounded-full">
              {/* Progress circle */}
              <svg
                width={size}
                height={size}
                className="transform -rotate-90"
              >
                {/* Background circle */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth={strokeWidth}
                  fill="none"
                />
                {/* Progress circle */}
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  stroke="white"
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progress)}
                  className="transition-all duration-100"
                />
              </svg>
              
              {/* Refresh icon in center */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={isRefreshing ? { rotate: 360 } : { rotate: progress * 180 }}
                transition={isRefreshing ? { 
                  duration: 1, 
                  repeat: Infinity, 
                  ease: "linear" 
                } : { 
                  duration: 0.1 
                }}
              >
                <ArrowClockwise 
                  className="w-5 h-5 text-white" 
                  weight={shouldRefresh || isRefreshing ? "bold" : "regular"} 
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </div>
  )
}
