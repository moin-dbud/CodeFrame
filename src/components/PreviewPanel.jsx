import { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ZoomIn, ZoomOut, Maximize2, Eye } from 'lucide-react'
import useStore, { CROP_PRESETS } from '../store/useStore'
import { highlight } from '../lib/shiki'
import CodeFrame from './CodeFrame'

export default function PreviewPanel({ onPreviewRef }) {
  const { code, language, theme, cropPreset } = useStore()
  const [highlightedHtml, setHighlightedHtml] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [zoom, setZoom] = useState(0.75)
  const previewRef = useRef(null)

  // Pass previewRef up to parent for export
  useEffect(() => {
    if (onPreviewRef) onPreviewRef(previewRef)
  }, [onPreviewRef])

  // Debounced highlight — uses ref to avoid setting loading state synchronously in effect
  useEffect(() => {
    let cancelled = false

    const timer = setTimeout(async () => {
      if (cancelled) return
      setIsLoading(true)
      const html = await highlight(code, language, theme)
      if (!cancelled) {
        setHighlightedHtml(html)
        setIsLoading(false)
      }
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [code, language, theme])

  const crop = CROP_PRESETS.find((c) => c.value === cropPreset)

  const containerStyle = crop?.ratio
    ? { aspectRatio: crop.ratio, overflow: 'hidden', maxWidth: '100%' }
    : {}

  return (
    <div className="panel flex flex-col gap-4 h-full min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Eye size={14} style={{ color: 'var(--accent-cyan)' }} />
          <span className="panel-title mb-0">Live Preview</span>
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(6,182,212,0.1)',
                  color: 'var(--accent-cyan)',
                  border: '1px solid rgba(6,182,212,0.2)',
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Highlighting…
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Zoom controls */}
        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => setZoom((z) => Math.max(0.3, +(z - 0.1).toFixed(1)))}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            id="zoom-out-btn"
          >
            <ZoomOut size={12} />
          </motion.button>
          <span
            className="text-xs font-mono w-10 text-center"
            style={{ color: 'var(--text-muted)' }}
          >
            {Math.round(zoom * 100)}%
          </span>
          <motion.button
            onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(1)))}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            id="zoom-in-btn"
          >
            <ZoomIn size={12} />
          </motion.button>
          <motion.button
            onClick={() => setZoom(0.75)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            id="zoom-reset-btn"
            title="Reset zoom"
          >
            <Maximize2 size={12} />
          </motion.button>
        </div>
      </div>

      {/* Preview canvas */}
      <div
        className="flex-1 min-h-0 rounded-xl overflow-auto flex items-start justify-center no-scrollbar"
        style={{
          background:
            'repeating-conic-gradient(rgba(255,255,255,0.02) 0% 25%, transparent 0% 50%) 0 0 / 20px 20px',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            width: `${100 / zoom}%`,
            paddingTop: '24px',
            paddingBottom: '24px',
          }}
        >
          <div style={containerStyle}>
            <CodeFrame
              previewRef={previewRef}
              highlightedHtml={highlightedHtml}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>

      {/* Crop label */}
      {crop?.ratio && (
        <div
          className="text-center text-xs py-1.5 rounded-lg flex-shrink-0"
          style={{
            background: 'rgba(6,182,212,0.08)',
            color: 'var(--accent-cyan)',
            border: '1px solid rgba(6,182,212,0.15)',
          }}
        >
          {crop.label} crop active
        </div>
      )}
    </div>
  )
}
