import { useCallback, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import CodeEditor from './components/CodeEditor'
import CustomizationPanel from './components/CustomizationPanel'
import PreviewPanel from './components/PreviewPanel'
import ExportControls from './components/ExportControls'
import useStore from './store/useStore'

export default function App() {
  const { isDark } = useStore()
  const previewRef = useRef(null)

  // Apply dark/light class to html
  useEffect(() => {
    document.documentElement.className = isDark ? 'dark' : 'light'
  }, [isDark])

  const handlePreviewRef = useCallback((ref) => {
    previewRef.current = ref.current
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: isDark
              ? 'linear-gradient(rgba(139,92,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.03) 1px, transparent 1px)'
              : 'linear-gradient(rgba(139,92,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.06) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Orbs */}
        <div
          className="orb orb-purple"
          style={{ width: 600, height: 600, top: -200, left: -100 }}
        />
        <div
          className="orb orb-cyan"
          style={{ width: 500, height: 500, bottom: -150, right: -100 }}
        />
        <div
          className="orb orb-pink"
          style={{ width: 400, height: 400, top: '40%', left: '50%', transform: 'translate(-50%, -50%)' }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 md:px-6 py-6">
          {/* 3-column layout */}
          <div className="grid gap-5" style={{ gridTemplateColumns: '340px 1fr 300px', minHeight: 'calc(100vh - 140px)' }}>
            
            {/* LEFT: Code Editor */}
            <motion.div
              className="flex flex-col"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <CodeEditor />
            </motion.div>

            {/* CENTER: Preview + Customization (stacked) */}
            <motion.div
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{ minHeight: 0 }}
            >
              {/* Preview takes most space */}
              <div style={{ flex: '1 1 auto', minHeight: '400px' }}>
                <PreviewPanel onPreviewRef={handlePreviewRef} />
              </div>
            </motion.div>

            {/* RIGHT: Export (sticky) + Customization (scrollable) */}
            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ height: 'calc(100vh - 140px)', minHeight: 0 }}
            >
              {/* Export pinned at top */}
              <div className="flex-shrink-0">
                <ExportControls previewRef={previewRef} />
              </div>
              {/* Customization fills rest and scrolls */}
              <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
                <CustomizationPanel />
              </div>
            </motion.div>
          </div>
        </main>

        {/* Footer */}
        <footer
          className="relative z-10 border-t text-center py-4 text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <span className="gradient-text font-semibold">CodeFrame</span>
          {' '}— Built with ❤️ using React + Shiki + Framer Motion
        </footer>
      </div>
    </div>
  )
}
