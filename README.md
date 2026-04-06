# CodeFrame 🎨

> **Beautiful code screenshots** — Paste, customize, and export pixel-perfect code images for LinkedIn, Twitter, and portfolios.

![CodeFrame App](./public/preview.png)

## ✨ Features

- **Syntax Highlighting** — 32 languages powered by [Shiki.js](https://shiki.style/)
- **8 Themes** — Dracula, One Dark Pro, GitHub Dark, Nord, Tokyo Night, Material, Vitesse, Ayu Dark
- **5 Frame Styles** — macOS, Terminal, Minimal, Glass, MoinOS (custom futuristic)
- **Background Picker** — 8 gradient presets + 4 solid colors
- **Layout Controls** — Padding, border radius, shadow intensity sliders
- **Crop Presets** — Twitter/X, LinkedIn, Instagram Square, Instagram 4:5
- **Export** — PNG at 1x / 2x / 3x resolution via `html-to-image`
- **Dark / Light Mode** — Toggle with smooth transitions
- **Drag & Drop** — Drop a code file directly onto the editor
- **Keyboard Shortcut** — `Ctrl/Cmd + Enter` to export

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 6 | Build tooling |
| Tailwind CSS v4 | Styling |
| Zustand | State management |
| Shiki.js | Syntax highlighting |
| html-to-image | PNG export |
| Framer Motion | Animations |
| Lucide React | Icons |

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# 1. Clone or navigate to the project
cd CodeFrame

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Logo, tagline, dark/light toggle
│   ├── CodeEditor.jsx      # Textarea with line numbers, drag-drop, copy/paste
│   ├── CustomizationPanel.jsx  # Language, theme, frame, background, sliders
│   ├── PreviewPanel.jsx    # Live preview with zoom controls
│   ├── CodeFrame.jsx       # 5 frame components (macOS, Terminal, Minimal, Glass, MoinOS)
│   └── ExportControls.jsx  # Export button with animated states
├── store/
│   └── useStore.js         # Zustand store + all constants
├── lib/
│   └── shiki.js            # Shiki singleton with lazy loading
├── styles/
│   └── shiki.css           # Shiki output overrides
├── index.css               # Global CSS, design tokens, animations
├── main.jsx                # Entry point
└── App.jsx                 # Root layout (3-column grid)
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + Enter` | Export as PNG |

## 🎨 Frame Styles

| Frame | Description |
|---|---|
| **macOS** | Classic window chrome with traffic light buttons |
| **Terminal** | Dark terminal with monochrome window controls |
| **Minimal** | Clean border only, no chrome |
| **Glass** | Frosted glass effect with backdrop blur |
| **MoinOS** | Futuristic custom frame with purple glow accents |

## 📤 Export Options

- **Formats**: PNG only (lossless)
- **Resolutions**: 1x (screen), 2x (retina), 3x (ultra HD)
- **Crop Presets**: Free, Twitter/X (16:9), LinkedIn (1.91:1), Instagram Square (1:1), Instagram Portrait (4:5)

---

Built with ❤️ using React + Shiki + Framer Motion
