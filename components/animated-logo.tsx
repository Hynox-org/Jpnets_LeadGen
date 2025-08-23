"use client"

import { useState, useEffect } from "react"

export function AnimatedLogo() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="flex items-center space-x-2">
      <div className={`transition-all duration-700 ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
        <div className="flex items-center">
          <span className="text-3xl font-bold text-primary tracking-tight">HX</span>
        </div>
      </div>
    </div>
  )
}
