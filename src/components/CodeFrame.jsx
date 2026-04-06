import { useMemo } from 'react'
import useStore from '../store/useStore'

const SHADOWS = [
  'none',
  '0 4px 16px rgba(0,0,0,0.3)',
  '0 8px 32px rgba(0,0,0,0.5)',
  '0 16px 64px rgba(0,0,0,0.7)',
  '0 24px 80px rgba(0,0,0,0.85), 0 8px 24px rgba(0,0,0,0.6)',
]

// macOS-style window chrome
function MacOsFrame({ children, borderRadius }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius,
        border: '1px solid rgba(255,255,255,0.12)',
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 h-10 flex-shrink-0"
        style={{
          background: 'rgba(30,30,46,0.95)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        </div>
        <div
          className="flex-1 text-center text-xs font-medium"
          style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'JetBrains Mono, monospace' }}
        >
          snippet.ts
        </div>
      </div>
      {children}
    </div>
  )
}

// Terminal-style window
function TerminalFrame({ children, borderRadius }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius,
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        className="flex items-center gap-3 px-4 h-10"
        style={{
          background: '#1a1b26',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
        </div>
        <span
          className="text-xs font-mono"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          bash — zsh — 80×24
        </span>
      </div>
      {children}
    </div>
  )
}

// Minimal frame (no chrome, just border)
function MinimalFrame({ children, borderRadius }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius,
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {children}
    </div>
  )
}

// Glass frame with blur effect
function GlassFrame({ children, borderRadius }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius,
        border: '1px solid rgba(255,255,255,0.15)',
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      {/* Glass header */}
      <div
        className="flex items-center justify-between px-4 h-10"
        style={{
          background: 'rgba(255,255,255,0.06)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex gap-1.5">
          {['rgba(255,100,100,0.7)', 'rgba(255,200,50,0.7)', 'rgba(50,200,100,0.7)'].map((c, i) => (
            <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="flex items-center gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ background: 'rgba(255,255,255,0.3)' }}
            />
          ))}
        </div>
      </div>
      {children}
    </div>
  )
}

// MoinOS — futuristic, custom frame
function MoinOSFrame({ children, borderRadius }) {
  return (
    <div
      className="overflow-hidden"
      style={{
        borderRadius,
        border: '1px solid rgba(139,92,246,0.4)',
        boxShadow: '0 0 40px rgba(139,92,246,0.2), inset 0 0 40px rgba(139,92,246,0.02)',
      }}
    >
      {/* Header bar */}
      <div
        className="flex items-center gap-3 px-4 h-11"
        style={{
          background: 'linear-gradient(90deg, rgba(15,15,25,0.98) 0%, rgba(25,15,45,0.98) 100%)',
          borderBottom: '1px solid rgba(139,92,246,0.25)',
        }}
      >
        {/* OS Logo */}
        <div
          className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            fontFamily: 'JetBrains Mono, monospace',
            color: 'white',
            fontSize: '8px',
          }}
        >
          M
        </div>

        {/* Tab bar */}
        <div
          className="flex items-center gap-1 px-3 py-1 rounded-md text-xs font-mono"
          style={{
            background: 'rgba(139,92,246,0.12)',
            border: '1px solid rgba(139,92,246,0.25)',
            color: 'rgba(167,139,250,0.9)',
            fontSize: '11px',
          }}
        >
          <span style={{ color: 'rgba(139,92,246,0.6)' }}>~/</span>
          <span>moin</span>
          <span style={{ color: 'rgba(139,92,246,0.6)' }}>/</span>
          <span>snippet</span>
          <span className="ml-1" style={{ color: '#06b6d4' }}>.ts</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {/* Status indicators */}
          {['#8b5cf6', '#06b6d4', '#10b981'].map((c, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: c, boxShadow: `0 0 4px ${c}` }}
            />
          ))}
        </div>
      </div>

      {/* Active indicator line */}
      <div
        className="h-px"
        style={{ background: 'linear-gradient(90deg, #8b5cf6, #06b6d4, transparent)' }}
      />

      {children}
    </div>
  )
}

const FRAME_COMPONENTS = {
  macos: MacOsFrame,
  terminal: TerminalFrame,
  minimal: MinimalFrame,
  glass: GlassFrame,
  moinos: MoinOSFrame,
}

export default function CodeFrame({ previewRef, highlightedHtml, isLoading }) {
  const { frameStyle, background, padding, borderRadius, shadowLevel } = useStore()

  const FrameComponent = FRAME_COMPONENTS[frameStyle] || MacOsFrame

  const shadow = SHADOWS[shadowLevel]

  const frameContent = useMemo(() => (
    <div
      style={{
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: '13px',
        lineHeight: '1.7',
        background: 'transparent',
        overflow: 'auto',
        maxHeight: '70vh',
      }}
    >
      {isLoading ? (
        <div className="p-6 space-y-2">
          {[80, 60, 95, 45, 70, 55, 85, 40].map((w, i) => (
            <div
              key={i}
              className="skeleton h-4 rounded"
              style={{ width: `${w}%`, animationDelay: `${i * 0.08}s` }}
            />
          ))}
        </div>
      ) : (
        <div
          className="shiki-wrapper"
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          style={{
            background: 'transparent !important',
          }}
        />
      )}
    </div>
  ), [isLoading, highlightedHtml])

  return (
    <div
      ref={previewRef}
      className="flex items-center justify-center"
      style={{
        padding: `${padding}px`,
        background: background.css,
        borderRadius: '8px',
        minWidth: '100%',
        minHeight: '200px',
      }}
    >
      <div
        style={{
          width: '100%',
          boxShadow: shadow,
          borderRadius,
        }}
      >
        <FrameComponent borderRadius={borderRadius}>
          {frameContent}
        </FrameComponent>
      </div>
    </div>
  )
}
