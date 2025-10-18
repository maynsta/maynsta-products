"use client"

import { useEffect, useState } from "react"

export function MaynstaLogo({ size = 60, animated = false }: { size?: number; animated?: boolean }) {
  const [isAnimating, setIsAnimating] = useState(animated)

  useEffect(() => {
    if (animated) {
      setIsAnimating(true)
    }
  }, [animated])

  return (
    <div
      className={`relative ${isAnimating ? "logo-animation" : ""}`}
      style={{
        width: isAnimating ? "8px" : `${size}px`,
        height: isAnimating ? "8px" : `${size}px`,
      }}
    >
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="oklch(0.55 0.22 25)" />
            <stop offset="100%" stopColor="oklch(0.75 0.15 25)" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="48" stroke="url(#logoGradient)" strokeWidth="16" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}
