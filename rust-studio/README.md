# Rust Presentation Studio

A modular presentation editor and Open XML (`.pptx`) studio built with a dual-runtime architecture:

1. **Interactive Web & Full-Stack Studio (`/src`, `/server.ts`)**: Runs live in browser/Node.js with Express + SQLite (`sql.js` WebAssembly), real Open XML `.pptx` import/export, vector SVG/PNG/JPEG/PDF export, 8 statistical chart types with integrated spreadsheet/CSV/JSON data editing, animations, Presenter View, and server-side AI assistance.
2. **Native Rust Desktop Crate (`/rust-studio`)**: Complete modular Rust workspace built on `eframe`/`egui`, `serde`, `tokio`, `rusqlite`, `zip` + `quick-xml`, and `printpdf`.

## Architecture Overview

- **UI Layer (`ui`, `canvas`)**: Immediate-mode `egui` panels (top ribbon, slide thumbnails, central canvas, properties inspector) paired with clean separation from business state.
- **Document Model (`presentation`, `slide`, `elements`)**: Strongly typed slides, dimensions (16:9, 4:3, Custom), master themes, and tagged enum elements (Text, Shape, Image, Table, Chart, Equation).
- **Engines (`chart_engine`, `text_engine`, `image_engine`, `animation`, `transitions`)**: Statistical quartile/histogram math, LaTeX-to-Unicode equation rendering, texture caching, and keyframe interpolation.
- **Interoperability (`pptx_import`, `pptx_export`, `pdf_export`, `storage`)**: ZIP + XML Open XML archive handling, `printpdf` multi-page export, and `rusqlite` persistence.

## Installation & Build Instructions (Native Rust)

```bash
cd rust-studio
cargo test
cargo build --release
cargo run --release
```

## Running the Interactive Studio & Test Suite (Node.js)

```bash
npm install
npm test
npm run dev
```
