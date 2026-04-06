import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Loader2, CheckCircle, ImageIcon, Zap } from 'lucide-react'
import { toPng } from 'html-to-image'
import useStore, { RESOLUTIONS, CROP_PRESETS } from '../store/useStore'

const EXPORT_STATES = {
  IDLE: 'idle',
  RENDERING: 'rendering',
  DONE: 'done',
}

export default function ExportControls({ previewRef }) {
  const { resolution, cropPreset, setIsExporting, setExportDone } = useStore()
  const [exportState, setExportState] = useState(EXPORT_STATES.IDLE)

  const handleExport = useCallback(async () => {
    if (!previewRef?.current) return
    if (exportState !== EXPORT_STATES.IDLE) return

    setExportState(EXPORT_STATES.RENDERING)
    setIsExporting(true)

    try {
      const scale = resolution
      const dataUrl = await toPng(previewRef.current, {
        pixelRatio: scale,
        quality: 1,
        cacheBust: true,
        skipFonts: false,
      })

      // Trigger download
      const link = document.createElement('a')
      link.download = `codeframe-${Date.now()}.png`
      link.href = dataUrl
      link.click()

      setExportState(EXPORT_STATES.DONE)
      setExportDone(true)

      setTimeout(() => {
        setExportState(EXPORT_STATES.IDLE)
        setExportDone(false)
      }, 3000)
    } catch (err) {
      console.error('Export error:', err)
      setExportState(EXPORT_STATES.IDLE)
    } finally {
      setIsExporting(false)
    }
  }, [previewRef, resolution, exportState, setIsExporting, setExportDone])

  // Keyboard shortcut: Ctrl/Cmd + Enter
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        handleExport()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handleExport])

  const resLabel = RESOLUTIONS.find((r) => r.value === resolution)?.label || `${resolution}x`
  const cropLabel = CROP_PRESETS.find((c) => c.value === cropPreset)?.label || 'Free'

  const isRendering = exportState === EXPORT_STATES.RENDERING
  const isDone = exportState === EXPORT_STATES.DONE

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Title */}
      <div className="flex items-center gap-2">
        <div
          className="w-6 h-6 rounded flex items-center justify-center"
          style={{ background: 'rgba(6,182,212,0.15)' }}
        >
          <Zap size={12} style={{ color: 'var(--accent-cyan)' }} />
        </div>
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'var(--text-muted)' }}
        >
          Export
        </span>
      </div>

      {/* Info chips */}
      <div className="flex flex-wrap gap-2">
        <div
          className="px-3 py-1 rounded-full text-xs flex items-center gap-1.5"
          style={{
            background: 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <ImageIcon size={10} />
          PNG
        </div>
        <div
          className="px-3 py-1 rounded-full text-xs"
          style={{
            background: 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {resLabel}
        </div>
        <div
          className="px-3 py-1 rounded-full text-xs"
          style={{
            background: 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {cropLabel}
        </div>
      </div>

      {/* Export button */}
      <motion.button
        onClick={handleExport}
        disabled={isRendering}
        whileHover={!isRendering && !isDone ? { scale: 1.02, y: -2 } : {}}
        whileTap={!isRendering ? { scale: 0.98 } : {}}
        id="export-btn"
        className="relative w-full py-3.5 rounded-xl font-semibold text-sm overflow-hidden flex items-center justify-center gap-2.5"
        style={{
          background: isDone
            ? 'linear-gradient(135deg, #10b981, #059669)'
            : isRendering
              ? 'linear-gradient(135deg, #6d61b4, #5b4a9e)'
              : 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
          color: 'white',
          border: 'none',
          cursor: isRendering ? 'not-allowed' : 'pointer',
          boxShadow: isDone
            ? '0 8px 25px rgba(16,185,129,0.4)'
            : isRendering
              ? 'none'
              : '0 8px 25px rgba(139,92,246,0.4)',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Sheen animation */}
        {!isRendering && !isDone && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 1 }}
          />
        )}

        <AnimatePresence mode="wait">
          {isRendering ? (
            <motion.span
              key="rendering"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              <Loader2 size={16} className="animate-spin" />
              Rendering…
            </motion.span>
          ) : isDone ? (
            <motion.span
              key="done"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <CheckCircle size={16} />
              Exported Successfully!
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              <Download size={16} />
              Export as PNG
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Keyboard shortcut hint */}
      <div
        className="flex items-center justify-center gap-1.5 text-xs"
        style={{ color: 'var(--text-muted)' }}
      >
        <kbd
          className="px-1.5 py-0.5 rounded text-xs font-mono"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          Ctrl
        </kbd>
        +
        <kbd
          className="px-1.5 py-0.5 rounded text-xs font-mono"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          Enter
        </kbd>
        <span>to export</span>
      </div>
    </div>
  )
}
