import { useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Clipboard, Trash2, FileCode } from 'lucide-react'
import useStore from '../store/useStore'

export default function CodeEditor() {
  const { code, setCode } = useStore()
  const textareaRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [copySuccess, setCopySuccess] = useState(false)

  const handleChange = useCallback((e) => {
    setCode(e.target.value)
  }, [setCode])

  const handlePaste = useCallback(() => {
    navigator.clipboard.readText().then((text) => {
      setCode(text)
    }).catch(() => {
      textareaRef.current?.focus()
    })
  }, [setCode])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    })
  }, [code])

  const handleClear = useCallback(() => {
    setCode('')
    textareaRef.current?.focus()
  }, [setCode])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('text')) {
      const reader = new FileReader()
      reader.onload = (ev) => setCode(ev.target.result)
      reader.readAsText(file)
    }
  }, [setCode])

  const lineCount = code.split('\n').length

  return (
    <div className="panel flex flex-col gap-4 h-full min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <FileCode size={14} style={{ color: 'var(--accent-purple)' }} />
          <span className="panel-title mb-0">Code Editor</span>
        </div>
        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>{lineCount} {lineCount === 1 ? 'line' : 'lines'}</span>
          <span>·</span>
          <span>{code.length} chars</span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <motion.button
          onClick={handlePaste}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary flex items-center gap-2 flex-1 justify-center py-2 text-xs"
          id="paste-btn"
        >
          <Clipboard size={13} />
          Paste
        </motion.button>
        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary flex items-center gap-2 flex-1 justify-center py-2 text-xs"
          id="copy-btn"
          style={copySuccess ? { color: '#10b981', borderColor: '#10b981' } : {}}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={copySuccess ? 'done' : 'copy'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center gap-2"
            >
              {copySuccess ? '✓ Copied!' : <><Clipboard size={13} />Copy</>}
            </motion.span>
          </AnimatePresence>
        </motion.button>
        <motion.button
          onClick={handleClear}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary flex items-center gap-2 py-2 px-3 text-xs"
          id="clear-btn"
          style={{ color: '#ef4444' }}
          title="Clear editor"
        >
          <Trash2 size={13} />
        </motion.button>
      </div>

      {/* Editor area */}
      <div
        className="relative flex-1 min-h-0 rounded-xl overflow-hidden transition-all duration-200"
        style={{
          border: isDragging
            ? '2px dashed var(--accent-purple)'
            : '1px solid var(--border-subtle)',
          background: 'var(--bg-elevated)',
          boxShadow: isDragging ? '0 0 20px rgba(139,92,246,0.2)' : 'none',
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Line numbers */}
        <div
          className="absolute left-0 top-0 bottom-0 w-12 pt-4 pb-4 flex flex-col items-end pr-3 select-none overflow-hidden"
          style={{
            borderRight: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
            fontSize: '12px',
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: '1.75rem',
          }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i + 1}>{i + 1}</span>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={handleChange}
          spellCheck={false}
          id="code-textarea"
          className="absolute inset-0 resize-none outline-none font-mono text-sm"
          style={{
            background: 'transparent',
            color: 'var(--text-primary)',
            padding: '16px 16px 16px 56px',
            lineHeight: '1.75rem',
            tabSize: 2,
            scrollbarWidth: 'thin',
          }}
        />

        {/* Drag overlay */}
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl"
              style={{ background: 'rgba(139,92,246,0.15)', backdropFilter: 'blur(4px)' }}
            >
              <Upload size={32} style={{ color: 'var(--accent-purple)' }} />
              <p className="font-semibold text-sm" style={{ color: 'var(--accent-purple)' }}>
                Drop your file here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Drop hint */}
      <div
        className="flex items-center justify-center gap-2 text-xs flex-shrink-0"
        style={{ color: 'var(--text-muted)' }}
      >
        <Upload size={11} />
        Drag & drop a text/code file to load it
      </div>
    </div>
  )
}
