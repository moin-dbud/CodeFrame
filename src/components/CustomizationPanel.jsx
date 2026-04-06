import { motion } from 'framer-motion'
import { Palette, Code, Layers, Image as ImageIcon, ChevronRight } from 'lucide-react'
import useStore, { LANGUAGES, THEMES, FRAME_STYLES, BACKGROUNDS, CROP_PRESETS, RESOLUTIONS } from '../store/useStore'

function SectionHeader({ icon: IconComp, title }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div
        className="w-6 h-6 rounded flex items-center justify-center"
        style={{ background: 'rgba(139,92,246,0.15)' }}
      >
        <IconComp size={12} style={{ color: 'var(--accent-purple)' }} />
      </div>
      <span className="panel-title mb-0">{title}</span>
    </div>
  )
}

function FrameCard({ frame, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all text-center"
      style={{
        background: active ? 'rgba(139,92,246,0.1)' : 'var(--bg-elevated)',
        border: active ? '1px solid var(--accent-purple)' : '1px solid var(--border-subtle)',
        boxShadow: active ? '0 0 12px rgba(139,92,246,0.2)' : 'none',
      }}
      id={`frame-${frame.value}`}
    >
      <span className="text-lg">{frame.icon}</span>
      <span
        className="text-xs font-medium leading-none"
        style={{ color: active ? 'var(--accent-purple)' : 'var(--text-secondary)' }}
      >
        {frame.label}
      </span>
    </motion.button>
  )
}

function ThemeChip({ theme, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-left"
      style={{
        background: active ? 'rgba(139,92,246,0.1)' : 'var(--bg-elevated)',
        border: active ? '1px solid var(--accent-purple)' : '1px solid var(--border-subtle)',
        width: '100%',
      }}
      id={`theme-${theme.value}`}
    >
      <div
        className="w-3 h-3 rounded-full flex-shrink-0"
        style={{ background: theme.accent, boxShadow: `0 0 6px ${theme.accent}88` }}
      />
      <span
        className="text-xs font-medium"
        style={{ color: active ? 'var(--accent-purple)' : 'var(--text-secondary)' }}
      >
        {theme.label}
      </span>
      {active && <ChevronRight size={10} className="ml-auto" style={{ color: 'var(--accent-purple)' }} />}
    </motion.button>
  )
}

export default function CustomizationPanel() {
  const {
    language, theme, frameStyle, background,
    padding, borderRadius, shadowLevel, cropPreset, resolution,
    setLanguage, setTheme, setFrameStyle, setBackground,
    setPadding, setBorderRadius, setShadowLevel, setCropPreset, setResolution,
  } = useStore()

  return (
    <div className="flex flex-col gap-4 pb-4">
      {/* Language & Theme */}
      <div className="panel">
        <SectionHeader icon={Code} title="Syntax" />

        {/* Language */}
        <div className="control-group">
          <label className="control-label">Language</label>
          <select
            className="control-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            id="language-select"
          >
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </div>

        {/* Theme */}
        <div className="control-group mb-0">
          <label className="control-label">Highlight Theme</label>
          <div className="flex flex-col gap-1.5">
            {THEMES.map((t) => (
              <ThemeChip
                key={t.value}
                theme={t}
                active={theme === t.value}
                onClick={() => setTheme(t.value)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Frame Style */}
      <div className="panel">
        <SectionHeader icon={Layers} title="Frame Style" />
        <div className="grid grid-cols-5 gap-2">
          {FRAME_STYLES.map((f) => (
            <FrameCard
              key={f.value}
              frame={f}
              active={frameStyle === f.value}
              onClick={() => setFrameStyle(f.value)}
            />
          ))}
        </div>
      </div>

      {/* Background */}
      <div className="panel">
        <SectionHeader icon={Palette} title="Background" />
        <div className="grid grid-cols-4 gap-2">
          {BACKGROUNDS.map((bg) => (
            <motion.button
              key={bg.id}
              onClick={() => setBackground(bg)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="rounded-lg aspect-square border-2 transition-all relative overflow-hidden"
              style={{
                background: bg.css,
                borderColor: background.id === bg.id ? 'white' : 'transparent',
                boxShadow: background.id === bg.id ? '0 0 0 2px var(--accent-purple)' : 'none',
              }}
              title={bg.label}
              id={`bg-${bg.id}`}
            >
              {background.id === bg.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="text-white text-xs font-bold drop-shadow">✓</span>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
        <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
          {background.label}
        </p>
      </div>

      {/* Layout Controls */}
      <div className="panel">
        <SectionHeader icon={ImageIcon} title="Layout" />

        {/* Padding */}
        <div className="control-group">
          <div className="flex justify-between">
            <label className="control-label mb-0">Padding</label>
            <span className="text-xs font-mono" style={{ color: 'var(--accent-purple)' }}>{padding}px</span>
          </div>
          <input
            type="range" min={16} max={96} value={padding}
            onChange={(e) => setPadding(Number(e.target.value))}
            className="slider-input mt-2"
            id="padding-slider"
          />
        </div>

        {/* Border Radius */}
        <div className="control-group">
          <div className="flex justify-between">
            <label className="control-label mb-0">Border Radius</label>
            <span className="text-xs font-mono" style={{ color: 'var(--accent-purple)' }}>{borderRadius}px</span>
          </div>
          <input
            type="range" min={0} max={32} value={borderRadius}
            onChange={(e) => setBorderRadius(Number(e.target.value))}
            className="slider-input mt-2"
            id="radius-slider"
          />
        </div>

        {/* Shadow */}
        <div className="control-group mb-0">
          <div className="flex justify-between">
            <label className="control-label mb-0">Shadow</label>
            <span className="text-xs font-mono" style={{ color: 'var(--accent-purple)' }}>
              {['None', 'Light', 'Medium', 'Heavy', 'Dramatic'][shadowLevel]}
            </span>
          </div>
          <input
            type="range" min={0} max={4} value={shadowLevel}
            onChange={(e) => setShadowLevel(Number(e.target.value))}
            className="slider-input mt-2"
            id="shadow-slider"
          />
        </div>
      </div>

      {/* Export Settings */}
      <div className="panel">
        <SectionHeader icon={ImageIcon} title="Export Settings" />

        {/* Resolution */}
        <div className="control-group">
          <label className="control-label">Resolution</label>
          <div className="flex gap-2">
            {RESOLUTIONS.map((r) => (
              <motion.button
                key={r.value}
                onClick={() => setResolution(r.value)}
                whileTap={{ scale: 0.95 }}
                className="chip flex-1"
                style={resolution === r.value ? {
                  background: 'rgba(139,92,246,0.15)',
                  borderColor: 'var(--accent-purple)',
                  color: 'var(--accent-purple)',
                } : {}}
                id={`res-${r.value}x`}
              >
                {r.value}x
              </motion.button>
            ))}
          </div>
        </div>

        {/* Crop Preset */}
        <div className="control-group mb-0">
          <label className="control-label">Crop Preset</label>
          <select
            className="control-select"
            value={cropPreset}
            onChange={(e) => setCropPreset(e.target.value)}
            id="crop-select"
          >
            {CROP_PRESETS.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
