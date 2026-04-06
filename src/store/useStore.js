import { create } from 'zustand'

// --- Constants ---
export const LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'jsx', label: 'JSX / React' },
  { value: 'tsx', label: 'TSX' },
  { value: 'python', label: 'Python' },
  { value: 'rust', label: 'Rust' },
  { value: 'go', label: 'Go' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'c', label: 'C' },
  { value: 'csharp', label: 'C#' },
  { value: 'css', label: 'CSS' },
  { value: 'html', label: 'HTML' },
  { value: 'json', label: 'JSON' },
  { value: 'yaml', label: 'YAML' },
  { value: 'bash', label: 'Bash / Shell' },
  { value: 'sql', label: 'SQL' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'dart', label: 'Dart' },
  { value: 'scala', label: 'Scala' },
  { value: 'haskell', label: 'Haskell' },
  { value: 'lua', label: 'Lua' },
  { value: 'r', label: 'R' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'graphql', label: 'GraphQL' },
  { value: 'toml', label: 'TOML' },
  { value: 'dockerfile', label: 'Dockerfile' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
]

export const THEMES = [
  { value: 'dracula', label: 'Dracula', accent: '#bd93f9' },
  { value: 'one-dark-pro', label: 'One Dark Pro', accent: '#61afef' },
  { value: 'github-dark', label: 'GitHub Dark', accent: '#58a6ff' },
  { value: 'nord', label: 'Nord', accent: '#88c0d0' },
  { value: 'tokyo-night', label: 'Tokyo Night', accent: '#7aa2f7' },
  { value: 'material-theme', label: 'Material', accent: '#80cbc4' },
  { value: 'vitesse-dark', label: 'Vitesse Dark', accent: '#4d9375' },
  { value: 'ayu-dark', label: 'Ayu Dark', accent: '#e6b450' },
]

export const FRAME_STYLES = [
  { value: 'macos', label: 'macOS', icon: '🍎' },
  { value: 'terminal', label: 'Terminal', icon: '⬛' },
  { value: 'minimal', label: 'Minimal', icon: '◻' },
  { value: 'glass', label: 'Glass', icon: '🫧' },
  { value: 'moinos', label: 'MoinOS', icon: '🚀' },
]

export const BACKGROUNDS = [
  { id: 'gradient-1', type: 'gradient', css: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', label: 'Violet Dream' },
  { id: 'gradient-2', type: 'gradient', css: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)', label: 'Purple → Cyan' },
  { id: 'gradient-3', type: 'gradient', css: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', label: 'Blue → Purple' },
  { id: 'gradient-4', type: 'gradient', css: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)', label: 'Pink → Violet' },
  { id: 'gradient-5', type: 'gradient', css: 'linear-gradient(135deg, #06b6d4 0%, #10b981 100%)', label: 'Cyan → Green' },
  { id: 'gradient-6', type: 'gradient', css: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)', label: 'Amber → Red' },
  { id: 'gradient-7', type: 'gradient', css: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)', label: 'Dark Abyss' },
  { id: 'gradient-8', type: 'gradient', css: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', label: 'Deep Ocean' },
  { id: 'solid-1', type: 'solid', css: '#0a0a0f', label: 'Void Black' },
  { id: 'solid-2', type: 'solid', css: '#1a1a2e', label: 'Navy Dark' },
  { id: 'solid-3', type: 'solid', css: '#13111c', label: 'Cosmic Dark' },
  { id: 'solid-4', type: 'solid', css: '#0d1117', label: 'GitHub Black' },
]

export const CROP_PRESETS = [
  { value: 'free', label: 'Free', ratio: null },
  { value: 'twitter', label: 'Twitter / X', ratio: 16 / 9 },
  { value: 'linkedin', label: 'LinkedIn', ratio: 1.91 / 1 },
  { value: 'instagram', label: 'Instagram Sq', ratio: 1 / 1 },
  { value: 'instagram-portrait', label: 'Instagram 4:5', ratio: 4 / 5 },
]

export const RESOLUTIONS = [
  { value: 1, label: '1x — Screen' },
  { value: 2, label: '2x — Retina' },
  { value: 3, label: '3x — Ultra HD' },
]

// Default code sample
const DEFAULT_CODE = `// CodeFrame — Beautiful Code Screenshots 🎨
import { useEffect, useState } from 'react'
import { createHighlighter } from 'shiki'

export async function highlight(code: string, lang: string) {
  const highlighter = await createHighlighter({
    themes: ['dracula', 'github-dark', 'nord'],
    langs: [lang],
  })

  return highlighter.codeToHtml(code, {
    lang,
    theme: 'dracula',
  })
}

// Paste your code here and watch the magic happen ✨`

// Zustand store
const useStore = create((set) => ({
  // Editor state
  code: DEFAULT_CODE,
  language: 'typescript',
  theme: 'dracula',
  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setTheme: (theme) => set({ theme }),

  // Frame state
  frameStyle: 'macos',
  setFrameStyle: (frameStyle) => set({ frameStyle }),

  // Background state
  background: BACKGROUNDS[1],
  setBackground: (background) => set({ background }),

  // Layout controls
  padding: 48,
  borderRadius: 12,
  shadowLevel: 3,
  setPadding: (padding) => set({ padding }),
  setBorderRadius: (borderRadius) => set({ borderRadius }),
  setShadowLevel: (shadowLevel) => set({ shadowLevel }),

  // Export state
  resolution: 2,
  cropPreset: 'free',
  setResolution: (resolution) => set({ resolution }),
  setCropPreset: (cropPreset) => set({ cropPreset }),

  // UI state
  isDark: true,
  isExporting: false,
  exportDone: false,
  toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
  setIsExporting: (isExporting) => set({ isExporting }),
  setExportDone: (exportDone) => set({ exportDone }),
}))

export default useStore
