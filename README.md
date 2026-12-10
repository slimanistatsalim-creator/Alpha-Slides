<div align="center">

<img src="src/assets/images/alpha_slides_banner_1796906729762.jpg" alt="Alpha Slides Banner — Design at Speed. Present with Precision." width="100%" />

<br /><br />

<img src="src/assets/images/alpha_slides_logo_1796906730508.jpg" alt="Alpha Slides Logo" width="88" height="88" />

# Alpha Slides

### **Design at Speed. Present with Precision.**

*An end-to-end WYSIWYG presentation, visual design, freehand ink, and statistical storytelling studio — **Developed by Slimani Salim***

[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](#tech-stack)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](#tech-stack)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](#tech-stack)
[![Open XML PPTX](https://img.shields.io/badge/Export-.pptx%20%7C%20.pdf%20%7C%20.svg%20%7C%20.png-0B57D0?style=flat-square)](#export--interoperability)
[![Vitest](https://img.shields.io/badge/Tests-Vitest_Verified-6E9F18?style=flat-square&logo=vitest&logoColor=white)](#testing--verification)

</div>

---

## Overview

**Alpha Slides** bridges the precision of a classic desktop presentation suite, the speed and visual craft of modern design studios, and the rigor of interactive data science. Built around an executive PowerPoint-style ribbon workspace paired with a live WYSIWYG canvas, it empowers creators, analysts, educators, and teams to sketch ideas with digital ink, build publication-grade statistical charts, orchestrate animations and transitions, generate multi-slide decks with AI, and export cleanly to Open XML (`.pptx`), PDF, SVG, or PNG.

---

## Key Features

### 1. Precision Authoring (`Home`, `Insert`, `Design`)
- **Typography & Formatting (`Home`)**: Font family & size steppers, Bold/Italic/Underline/Strikethrough, character spacing, text case transforms (`UPPERCASE`, `lowercase`, `Title Case`, `Sentence case`), color & highlight swatches, lists, alignment, line spacing, Format Painter, Find & Replace, and Quick Styles.
- **Rich Elements (`Insert`)**: Tables, stock photos, photo albums, slide screenshots, geometric shapes, vector icons, Canva-style stickers, WordArt presets, SmartArt diagrams, Slide Zoom & Summary Zoom cards, Action Buttons, Hyperlinks, Header & Footer / Slide Numbers, LaTeX Equations, Symbols, Video, Audio, and built-in Mic/Screen Recording.
- **Cohesive Visual Systems (`Design`)**: Curated theme gallery, color scheme & font-pair switchers, surface effect styles, gradient/solid/image backgrounds, Magic Resize across `16:9`, `4:3`, and custom slide dimensions.

### 2. Freehand Ink & Smart Conversion (`Draw`)
- **Expressive Ink Toolbox**: Select, polygon **Lasso Select**, hover/click **Eraser**, plus customizable **Pen**, **Galaxy Rainbow Pen**, **Pencil**, **Highlighter**, **Fountain Pen**, **Brush**, and a **+ Add Pen** creator.
- **Straightedge Ruler**: Interactive canvas ruler with `-15° / 0° / +15°` rotation and live stroke angle snapping.
- **Intelligent Ink Conversion**:
  - **Ink to Shape** converts hand-drawn strokes into editable ellipses, triangles, rectangles, or arrows.
  - **Ink to Math** transforms handwritten strokes into editable LaTeX `EquationElement` blocks.
  - **Ink Replay** animates stroke sequences chronologically right on the canvas.

### 3. Motion & Delivery (`Transitions`, `Animations`, `Slideshow`, `View`)
- **Transitions**: Morph, Fade, Push, Wipe, Split, Reveal, Cut, and Random Bars with directional controls, transition sound synthesis, per-slide duration, auto-advance timers, and "Apply to All".
- **Animations**: Entrance, Emphasis, and Exit animations, Chained Multi-Animations, `On Click` / `With Previous` / `After Previous` triggers, Animation Painter, Effect Options, and a sortable **Animation Pane**.
- **Slideshow & Presenter View**: Start from Beginning or Current Slide, Custom Slide Shows, Hidden Slide skipping, Loop until Esc, Slide Range filtering, Rehearse Timings, Audio Narration Recording, laser pointer, and dual-pane **Presenter View** with speaker notes & next-slide preview.
- **Workspace View Modes**: Normal, Outline View, Slide Sorter (drag & drop reordering), Notes Page, Reading View, Slide Master, Handout Master, Notes Master, Ruler/Grid/Guides toggles, LTR/RTL workspace flip, Grayscale / B&W display modes, Split Window comparison, and one-click Deck Macros.

### 4. Statistical Charts, Math & AI Studio
- **8 Chart Types**: Bar, Line, Area, Pie, Scatter, Histogram, Box Plot, and Heatmap with CSV/JSON import and live cell editing.
- **Server-Side Statistics Engine**: Descriptive summary stats, confidence intervals, linear regression ($R^2$), and Welch's *t*-test (`server/stats.ts`).
- **AI Deck Studio**: Structured deck generation up to **35 slides**, speaker notes drafting, text rewriting, and slide remixing powered by the Google GenAI SDK (`@google/genai`) through `/api/*` backend routes.

### 5. Export & Interoperability
- **Open XML (`.pptx`) Round-Trip**: Full ZIP-based `.pptx` export and import (`src/core/pptxEngine.ts`) preserving slide geometry, text boxes, shapes, tables, speaker notes, and aspect ratios.
- **Vector & Raster Outputs**: Print-ready multi-slide **PDF** (with optional speaker notes & handouts via `jspdf`), crisp **SVG** (including vector ink strokes), and high-DPI **PNG/JPG** rendering.
- **Local SQLite Persistence**: Auto-saved drafts, project library, and user preferences stored in SQLite via `sql.js` (`server/db.ts`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons, Motion |
| **Backend & Storage** | Express, `tsx`, SQLite (`sql.js`), `dotenv` |
| **AI & Document Engines** | `@google/genai`, `jszip` (Open XML `.pptx`), `jspdf` (PDF) |
| **Testing** | Vitest (`vitest run`) |
| **Native Core Blueprint** | Modular Rust/WASM engine design (`rust-studio/`) |

---

## Project Structure

```text
alpha-slides/
├── server.ts                  # Express server & Vite middleware entry (port 3000)
├── server/
│   ├── ai.ts                  # Server-side AI deck generation & validation
│   ├── db.ts                  # SQLite (sql.js) persistence for projects & preferences
│   └── stats.ts               # Statistical analysis engine (regression, Welch t-test)
├── src/
│   ├── App.tsx                # Main studio shell, state orchestration & modals
│   ├── components/
│   │   ├── AlphaSlidesLogo.tsx# Brand mark & developer credit component
│   │   ├── TopMenuAndRibbon.tsx# 10-tab PowerPoint-style ribbon (Home → AI Studio)
│   │   ├── SlideCanvas.tsx    # Interactive WYSIWYG stage, ink capture & ruler overlay
│   │   ├── PropertiesPanel.tsx# Context-aware element & background inspector
│   │   ├── SlideshowModal.tsx # Fullscreen presentation, laser, rehearsal & presenter view
│   │   ├── ViewWorkspaceModes.tsx# Outline, Notes Page, Reading & Master views
│   │   ├── CanvaStudioDrawer.tsx # Brand kit, templates, stickers & stock media
│   │   ├── AiAssistantDrawer.tsx # AI slide deck generator & text assistant
│   │   └── ...                # AnimationPane, ChartRenderer, SlideThumbnails, Modals
│   ├── core/
│   │   ├── types.ts           # Canonical slide, element, ink, animation & view types
│   │   ├── drawEngine.ts      # Ruler snap, eraser hit-test, lasso & ink-to-shape/math
│   │   ├── animationEngine.ts # Timeline scheduling & animation CSS resolution
│   │   ├── transitionEngine.ts# Transition presets & Web Audio sound synthesis
│   │   ├── chartEngine.ts     # 8-type SVG chart renderer & CSV/JSON parsers
│   │   ├── pptxEngine.ts      # Open XML (.pptx) importer & exporter
│   │   ├── exportEngine.ts    # SVG, PNG/JPG & multi-page PDF exporter
│   │   ├── viewEngine.ts      # Fit-to-window zoom, color filters & deck macros
│   │   └── __tests__/         # Automated Vitest suite
│   └── assets/images/         # Official Alpha Slides logo & hero banner artwork
└── rust-studio/               # Companion Rust architecture crate reference
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+ (with `npm`)

### Installation

```bash
npm install
```

### Environment Configuration
Copy `.env.example` to `.env` if you want to enable server-side AI deck generation:

```bash
cp .env.example .env
```

Set `GEMINI_API_KEY` inside `.env` (never expose private keys in client code).

### Development Server

```bash
npm run dev
```

The application and API server start together on **port 3000** (`http://localhost:3000`).

### Production Build & Start

```bash
npm run build
npm start
```

---

## Testing & Verification

Run the automated test suite and TypeScript static checks:

```bash
npm test      # Runs Vitest suite (src/core/__tests__/studio.test.ts)
npm run lint  # Runs tsc --noEmit type checking
```

---

## Author

<div align="center">

**Alpha Slides** — *"Design at Speed. Present with Precision."*

**Developed by Slimani Salim**

</div>
