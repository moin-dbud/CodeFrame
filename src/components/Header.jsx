import { motion } from 'framer-motion'
import { Code2, Sun, Moon, Sparkles } from 'lucide-react'
import useStore from '../store/useStore'

export default function Header() {
  const { isDark, toggleTheme } = useStore()

  return (
    <header className="relative z-20 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <div
        className="absolute inset-0"
        style={{ background: 'var(--bg-card)', backdropFilter: 'blur(12px)' }}
      />
      <div className="relative max-w-screen-2xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
            >
              <Code2 size={18} className="text-white" />
            </div>
            <div
              className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #ec4899, #f59e0b)' }}
            >
              <Sparkles size={7} className="text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight leading-none">
              <span className="gradient-text">Code</span>
              <span style={{ color: 'var(--text-primary)' }}>Frame</span>
            </h1>
            <p className="text-xs leading-none mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Beautiful code screenshots
            </p>
          </div>
        </motion.div>

        {/* Center tagline - hidden on small screens */}
        <motion.div
          className="hidden lg:flex items-center gap-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div
            className="px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-2"
            style={{
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              color: '#a78bfa',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping-soft inline-block" />
            Paste. Customize. Export. Share.
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Keyboard shortcut hint */}
          <div className="hidden md:flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            <kbd
              className="px-2 py-0.5 rounded text-xs font-mono"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              ⌘/Ctrl
            </kbd>
            <span>+</span>
            <kbd
              className="px-2 py-0.5 rounded text-xs font-mono"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              Enter
            </kbd>
            <span>to export</span>
          </div>

          {/* Theme toggle */}
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
            aria-label="Toggle light/dark mode"
          >
            <motion.div
              key={isDark ? 'moon' : 'sun'}
              initial={{ rotate: -30, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </header>
  )
}
