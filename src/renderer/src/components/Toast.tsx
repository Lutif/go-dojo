import React, { useEffect, useState } from 'react'

interface ToastProps {
  type: 'success' | 'belt' | 'milestone'
  title: string
  message?: string
  icon?: string
  duration?: number
  beltColor?: string
  beltKanji?: string
}

export default function Toast({
  type,
  title,
  message,
  icon,
  duration = 3500,
  beltColor,
  beltKanji,
}: ToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration)
    return () => clearTimeout(timer)
  }, [duration])

  if (!visible) return null

  if (type === 'belt') {
    return (
      <div className="fixed bottom-6 right-6 z-40 animate-belt-unlock">
        <div
          className="p-6 rounded-2xl backdrop-blur-xl border-2 shadow-2xl text-center max-w-xs animate-belt-pulse"
          style={{
            borderColor: beltColor,
            backgroundColor: `color-mix(in srgb, ${beltColor} 8%, transparent)`,
            boxShadow: `0 0 40px ${beltColor}40, 0 0 80px ${beltColor}20`,
          }}
        >
          <div className="text-3xl mb-2">{icon || '🥋'}</div>
          <div className="text-sm font-bold tracking-widest uppercase mb-1">{title}</div>
          {beltKanji && (
            <div className="text-2xl font-light mb-2 opacity-80">{beltKanji}</div>
          )}
          {message && (
            <div className="text-xs opacity-70 leading-relaxed">{message}</div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-slide-up">
      <div
        className={`p-4 rounded-lg backdrop-blur-xl border shadow-lg max-w-sm ${
          type === 'success'
            ? 'bg-go-success/10 border-go-success/30'
            : 'bg-go-blue/10 border-go-blue/30'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="text-lg">{icon || '✓'}</div>
          <div>
            <div className={`font-semibold text-sm ${
              type === 'success'
                ? 'text-go-success'
                : 'text-go-blue'
            }`}>
              {title}
            </div>
            {message && (
              <div className="text-xs text-go-muted/80 mt-1">{message}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
