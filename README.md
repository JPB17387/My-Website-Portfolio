# Jhon Paul Baonil — Engineering Portfolio

Personal engineering portfolio and case study showcase for **Jhon Paul Baonil**, built as a **React 18 + Vite 6 + Tailwind CSS 3** single-page application (SPA).

- **Live URL (GitHub Pages subpath)**: [https://jpb17387.github.io/My-Website-Portfolio/](https://jpb17387.github.io/My-Website-Portfolio/)
- **Routing & Subpath Strategy**: Hash-based routing (`#/`, `#/about`, `#/projects`, `#/contact`) paired with `base: './'` in `vite.config.js` and `getPublicAssetUrl()` in `src/utils/assets.js` so static assets and routes resolve reliably under GitHub Pages subpaths without server rewrites.

---

## Architecture & Project Structure

```text
├── index.html                  # SPA root document, Google Fonts, and ./icon.png favicon
├── vite.config.js              # Vite 6 config (React plugin, base: './', outDir: 'dist')
├── tailwind.config.js          # Tailwind CSS 3 theme fonts (Orbitron, Poppins, Inter) & cyber tokens
├── postcss.config.js           # PostCSS + Autoprefixer configuration
├── package.json                # Dependencies (react, react-dom, lucide-react) & Vite scripts
├── LICENSE                     # MIT License (Copyright (c) 2026 Jhon Paul Baonil)
├── README.md                   # Project documentation
├── public/                     # Static assets copied to dist/
│   ├── icon.png
│   ├── profilepic.png
│   ├── buy-me-a-coffe-qr-code.png
│   ├── Antigravity Hand Tracking.png
│   ├── Code Video Renderer.png
│   ├── DevVelocity.png
│   ├── CodeSprout 2025.png
│   └── CodeSprout 2026.png
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Hash router, dynamic document titles, and shared page shell
    ├── index.css               # Tailwind layers, :root cyber tokens, :focus-visible, reduced-motion rules
    ├── components/
    │   ├── CyberBackdrop.jsx   # Lightweight HTML5 canvas particle-net + CSS grid backdrop
    │   ├── Header.jsx          # Shared navigation with skip link, aria-current, and mobile drawer
    │   ├── Footer.jsx          # Semantic footer with route, GitHub, and Buy Me a Coffee links
    │   └── Reveal.jsx          # One-shot IntersectionObserver scroll-reveal wrapper
    ├── data/
    │   └── portfolioData.js    # Profile metadata, flagship case studies, archive, hackathons, skills
    ├── pages/
    │   ├── HomePage.jsx        # Hero overview, portrait, and Featured Systems Snapshot
    │   ├── AboutPage.jsx       # Background, grouped capabilities, and engineering direction
    │   ├── ProjectsPage.jsx    # Interactive case study tabs + Archive & Hackathons sections
    │   └── ContactPage.jsx     # Validated contact form, shifts availability, and Buy Me a Coffee QR
    └── utils/
        └── assets.js           # Subpath-safe public/ URL resolver via import.meta.env.BASE_URL
```

---

## Key Features & Case Studies

### UI, Motion & Accessibility
- **Cyber / Glassmorphism Backdrop (`CyberBackdrop.jsx`)**: Custom HTML5 canvas particle constellation and CSS radial/grid ambient overlay replacing external Three.js/Vanta scripts. Automatically stops its animation loop and draws a static frame when `prefers-reduced-motion: reduce` is enabled.
- **Accessibility & Navigation**:
  - Shared `Header.jsx` and `Footer.jsx` semantic landmarks with a skip-to-main-content link, `aria-current="page"` active route state, and a responsive mobile navigation drawer (`aria-expanded`, `aria-controls`, `Escape` key dismissal).
  - Global `:focus-visible` cyan outlines across links, buttons, tabs, and form controls, single `<h1>` per route view, `rel="noopener noreferrer"` on all `target="_blank"` links, and `@media (prefers-reduced-motion: reduce)` fallbacks in `src/index.css`.
  - `Reveal.jsx` unobserves sections once revealed so content remains visible instead of hiding again on scroll.

### Featured Case Studies vs. Archive (`src/data/portfolioData.js`)
- **Flagship Case Studies** (each structured with interactive **Architecture**, **Security & Data**, and **Trade-offs** tabs on `#/projects`):
  1. **CTU Student Affairs Office (SAO) Management System**: React 18, Vite, Tailwind CSS, Node.js, Express, MySQL 8.0, `department_service_schemas` dynamic headers, ExcelJS `.xlsx` workflows, RBAC & Express security hardening, and decoupled Ollama + ChromaDB RAG chatbot microservice.
  2. **Inventory & Sales Management System**: Next.js 14, React 18, SQLite (`better-sqlite3`), composite unique upserts, Chart.js multi-period analytics, SheetJS (`xlsx`), and `jsPDF` exports.
  3. **Hand Tricks — Real-Time Vision & 3D Hologram Engine**: Python, OpenCV, MediaPipe, custom `hologram3d.py` wireframe engine, 11 visual effects, scale-normalized pinch hysteresis, and EMA orientation smoothing.
  4. **Java Swing Ordering Management Platform**: Desktop GUI application built with Java Swing in Eclipse/WindowBuilder focusing on stateful order entry and client-side input validation.
- **Archive & Hackathons** (separated from flagship case studies):
  - **Archived Projects & Tools**: *Antigravity Hand Tracking (Early Prototype)*, *Code Video Renderer: Camera Follow Setup*, and *DevVelocity*.
  - **Hackathon Experiences**: *CodeSprout Beginner's Hackathon 2025* and *CodeSprout Beginner's Hackathon 2026*.

---

## Routes

| Hash Route | Component | Purpose |
| :--- | :--- | :--- |
| `#/` | `HomePage.jsx` | Hero introduction, portrait, CTAs, and Featured Systems Snapshot |
| `#/about` | `AboutPage.jsx` | Engineering background, grouped skills, and technical direction |
| `#/projects` | `ProjectsPage.jsx` | Flagship Case Studies and separated Archive & Hackathons sections |
| `#/contact` | `ContactPage.jsx` | Contact form, working-hour shifts (PHT / UTC+8), and Buy Me a Coffee QR card |

---

## Local Development, Build & Deployment

### Prerequisites
- Node.js 18+ and npm

### Commands

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview the production dist/ bundle locally
npm run preview
```

### Optional Contact Endpoint (`VITE_CONTACT_ENDPOINT`)
`ContactPage.jsx` validates `name`, `email`, and `message` client-side, includes a hidden honeypot field (`honeypot`) to filter automated bots, and submits a JSON `POST` request when `VITE_CONTACT_ENDPOINT` is configured:

```ini
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
```

Set `VITE_CONTACT_ENDPOINT` in `.env.local` (for local development/builds) or in your CI/CD build environment before running `npm run build`. When `VITE_CONTACT_ENDPOINT` is unset, `ContactPage.jsx` displays an informative status banner and offers a one-click **Copy Message** fallback alongside a GitHub profile link.

### Remaining Manual Items Before Publishing
1. **Review `.gitignore`**: In the repository's current `.gitignore`, `package.json` and `package-lock.json` are ignored while `dist/` is not ignored. Adjust `.gitignore` intentionally before committing so source manifests are tracked and build artifacts are handled as intended.
2. **Configure GitHub Pages Deployment**: Set up a GitHub Actions workflow (or publish `dist/` to the `gh-pages` branch) so GitHub Pages serves the Vite-built `dist/` output at `https://jpb17387.github.io/My-Website-Portfolio/`.

---

## License & Support

- **License**: Released under the **MIT License** (`Copyright (c) 2026 Jhon Paul Baonil`), matching [package.json](package.json) and [LICENSE](LICENSE).
- **Support**: [Buy Me a Coffee](https://buymeacoffee.com/paulb_codebreaker)

<p align="center">
  <img src="./public/buy-me-a-coffe-qr-code.png" alt="Buy Me a Coffee QR Code for Jhon Paul Baonil" width="300" height="300">
</p>
