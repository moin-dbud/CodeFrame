import { createHighlighter } from 'shiki'

let highlighterPromise = null
let cachedHighlighter = null

async function getHighlighter() {
  if (cachedHighlighter) return cachedHighlighter
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [
        'dracula',
        'one-dark-pro',
        'github-dark',
        'nord',
        'tokyo-night',
        'material-theme',
        'vitesse-dark',
        'ayu-dark',
      ],
      langs: [
        'javascript', 'typescript', 'jsx', 'tsx', 'python', 'rust', 'go',
        'java', 'cpp', 'c', 'csharp', 'css', 'html', 'json', 'yaml', 'bash',
        'sql', 'php', 'ruby', 'swift', 'kotlin', 'dart', 'scala', 'haskell',
        'lua', 'r', 'markdown', 'graphql', 'toml', 'dockerfile', 'vue', 'svelte',
      ],
    })
    cachedHighlighter = await highlighterPromise
  }
  return cachedHighlighter
}

export async function highlight(code, lang, theme) {
  try {
    const highlighter = await getHighlighter()
    const validLang = highlighter.getLoadedLanguages().includes(lang) ? lang : 'javascript'
    const validTheme = highlighter.getLoadedThemes().includes(theme) ? theme : 'dracula'

    return highlighter.codeToHtml(code, {
      lang: validLang,
      theme: validTheme,
    })
  } catch (err) {
    console.error('Shiki highlight error:', err)
    // Fallback: encode HTML entities
    const escaped = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    return `<pre><code>${escaped}</code></pre>`
  }
}

// Preload the highlighter on module import
getHighlighter().catch(console.error)
