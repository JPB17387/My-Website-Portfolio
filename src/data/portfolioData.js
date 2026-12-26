export const PROFILE = {
  brand: 'JPBaonil',
  name: 'Jhon Paul Baonil',
  headline: 'Full-Stack Web Developer, Systems Builder & Virtual Assistant',
  tagline:
    'Designing secure institutional portals, local-first analytics tools, real-time computer vision experiences, and dependable operational support.',
  githubUrl: 'https://github.com/JPB17387',
  buyMeACoffeeUrl: 'https://buymeacoffee.com/paulb_codebreaker',
  emailHandle: 'Contact via form or GitHub',
  shifts: [
    { label: 'Shift 1 (Early Sync Window)', hours: '3:00 AM – 1:00 PM PHT' },
    { label: 'Shift 2 (Overnight Window)', hours: '12:00 AM – 5:00 AM PHT' },
  ],
};

export const FLAGSHIP_CASE_STUDIES = [
  {
    id: 'ctu-sao-portal',
    title: 'CTU Student Affairs Office (SAO) Management System',
    category: 'Institutional Web Platform & AI Microservice',
    status: 'Production-Ready Architecture',
    stack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MySQL 8.0',
      'ExcelJS',
      'Ollama + ChromaDB',
    ],
    summary:
      'Unified digital portal digitizing student workflows across five CTU Student Affairs & Services units—Admissions, Scholarship, Job Placement, Other Services, and Student Orgs—paired with a decoupled local RAG policy assistant.',
    architecture: [
      'React + Vite + Tailwind SPA proxied to an Express REST API backed by a mysql2/promise connection pool.',
      'Dynamic Service Headers (`department_service_schemas`) + JSON submission columns allow administrators to update form fields and Admissions Billing / Pre-Enrollment templates without recurring SQL schema migrations.',
      'Bounded in-memory `.xlsx` spreadsheet import/export pipeline powered by ExcelJS and Multer, plus PM2 process management and Tailscale mesh VPN access for internal administrators.',
      'Decoupled AI microservice (`SAO-RAG-Chatbot-System`) running Ollama (`llama3.2`, `nomic-embed-text`) and ChromaDB (`sao_policy_docs`) over an SSRF-guarded backend proxy with database-backed template fallback.',
    ],
    securityAndData: [
      'Role-Based Access Control (`SUPER_ADMIN` global scope vs `DEPT_ADMIN` workspace scope) enforced via JWT/session verification and database identity reloads.',
      'Hardened Express surface: Helmet headers, exact-origin CORS allowlisting, `express-rate-limit` on `/api/auth/login` and chatbot routes, parameterized SQL queries, `sanitize-html`, and webhook secret validation.',
      'RAG prompt grounding wraps retrieved policy chunks as untrusted quoted context (`<context>`) with strict citation rules (`[Source N]`) to prevent prompt injection and policy hallucination.',
    ],
    tradeOffs: [
      'Stored dynamic form answers as MySQL JSON alongside relational student foreign keys—trading rigid column-per-question normalization for rapid departmental form evolution.',
      'Isolated the Ollama + ChromaDB RAG stack into a standalone microservice with graceful standby fallback so portal uptime never depends on local GPU/LLM availability.',
    ],
    links: [
      { label: 'SAO Portal Repo', url: 'https://github.com/JPB17387/SAO-System' },
      { label: 'RAG Chatbot Microservice', url: 'https://github.com/JPB17387/SAO-RAG-Chatbot-System' },
    ],
  },
  {
    id: 'inventory-sales-system',
    title: 'Inventory & Sales Management System',
    category: 'Local-First Retail Operations & Analytics',
    status: 'Deployed Local Web App',
    stack: [
      'Next.js 14',
      'React 18',
      'SQLite (better-sqlite3)',
      'Chart.js',
      'SheetJS (xlsx)',
      'jsPDF',
    ],
    summary:
      'Lightweight, zero-server-config daily sales and operational expense tracker built for copy and printing retail workflows, featuring interactive multi-period analytics and portable PDF/Excel reporting.',
    architecture: [
      'Full-stack Next.js App Router application combining daily transaction forms (`/`), interactive Chart.js analytics (`/analytics`), and tabular monthly reporting (`/reports`).',
      'Embedded `better-sqlite3` driver manages a local `inventory.db` file with automatic schema initialization and backward-compatible startup migrations (converting legacy `Ink` entries to structured `Other` expenses).',
      'Client-side document generation exports landscape filing sheets via `jsPDF` + `jspdf-autotable` and `.xlsx` workbooks via SheetJS.',
    ],
    securityAndData: [
      'Composite `UNIQUE` index on `(date, type, category)` enables deterministic upserts so double-submissions update existing daily totals instead of creating duplicate ledger rows.',
      'Interactive analytics compute Month-vs-Month and Year-vs-Year KPI deltas, radar category shares, stacked daily net sales, and progressive line trajectories directly from verified ledger records.',
    ],
    tradeOffs: [
      'Chose embedded SQLite (`better-sqlite3`) over an external database daemon so non-technical shop staff can launch the system with a single `.bat` script without network or DB setup.',
      'Prioritized fast single-workstation synchronous reliability over multi-branch cloud replication.',
    ],
    links: [
      { label: 'View Code Repository', url: 'https://github.com/JPB17387/Inventory-Web-App' },
    ],
  },
  {
    id: 'hand-tricks',
    title: 'Hand Tricks — Real-Time Vision & 3D Hologram Engine',
    category: 'Computer Vision & Interactive 3D Graphics',
    status: 'Active Desktop Engine',
    stack: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'Custom 3D Wireframe Engine',
      'WebSockets',
    ],
    summary:
      'Hardware-optimized real-time hand-tracking visualizer and keyboard-free 3D hologram interaction engine engineered to run smoothly even on modest 4GB RAM / legacy Intel i5 systems.',
    architecture: [
      'MediaPipe Hand Landmarker inference paired with an OpenCV rendering pipeline supporting 11 live visual effects (Inversion Portal, Energy Pulse, Particle Orbit, Digital Rain, Goku Power Core, Peace Sign Vanish).',
      'Custom `hologram3d.py` 3D projection engine with 16+ sci-fi wireframe models, full 3-axis ($R_x, R_y, R_z$) matrix rotation, Studio/Fast quality presets, and optional WebSocket landmark streaming on port 8765.',
      'Scale-normalized pinch hysteresis (thumb-to-index distance normalized by palm scale) with multi-frame debounce and adaptive EMA wrist-orientation smoothing prevents mid-drag jitter drops.',
    ],
    securityAndData: [
      'Processes webcam frames 100% locally in memory without cloud video uploads; snapshots and AVI recordings save strictly to local `captures/` storage when triggered.',
      'Downscaled inference paths and configurable 360p–4K camera presets guard frame pacing on constrained CPUs/GPUs.',
    ],
    tradeOffs: [
      'Built a custom perspective wireframe renderer in Python/NumPy/OpenCV rather than embedding a heavy OpenGL/Unreal runtime, keeping startup instant and resource overhead minimal.',
      'Used temporal EMA + angular deadzones (`< 0.6°/frame`) to trade sub-millimeter raw responsiveness for rock-solid mid-air hologram placement.',
    ],
    links: [
      { label: 'View Code Repository', url: 'https://github.com/JPB17387/Hand-Line-Tricks-with-Mediapipe-Python' },
    ],
  },
  {
    id: 'java-swing-ordering',
    title: 'Java Swing Ordering Management Platform',
    category: 'Desktop GUI & Order Workflow Application',
    status: 'Desktop Academic / Practice Build',
    stack: [
      'Java',
      'Java Swing',
      'Eclipse IDE',
      'WindowBuilder',
    ],
    summary:
      'Desktop ordering management platform designed in Eclipse with WindowBuilder and Java Swing to structure menu selection, item quantities, order totals, and operator checkout flows in a native desktop interface.',
    architecture: [
      'Event-driven Swing frame and panel layout constructed with WindowBuilder visual grid/layout containers for predictable desktop resizing.',
      'Separates order item state and line-item pricing calculations from UI action listeners so quantity changes and order resets stay synchronized.',
    ],
    securityAndData: [
      'Client-side input guards validate numeric quantities, prevent negative/invalid item counts, and sanitize empty customer/order selections before summarizing totals.',
    ],
    tradeOffs: [
      'Targeted zero-dependency JVM desktop execution with Swing + WindowBuilder instead of web wrappers, focusing on fast form ergonomics and offline classroom/kiosk reliability.',
    ],
    links: [],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    id: 'antigravity-hand-tracking',
    title: 'Antigravity Hand Tracking (Early Prototype)',
    image: 'Antigravity Hand Tracking.png',
    width: 1215,
    height: 622,
    alt: 'Antigravity Hand Tracking prototype showing glowing fingertip tracking lines rendered over a webcam feed',
    tag: 'Archive Prototype',
    summary:
      'Initial Python, OpenCV, and MediaPipe prototype exploring smooth fingertip glow connections between tracked hands—the foundation that evolved into the full Hand Tricks 3D engine.',
    links: [
      { label: 'View Code Repository', url: 'https://github.com/JPB17387/Hand-Line-Tricks-with-Mediapipe-Python.git' },
    ],
  },
  {
    id: 'code-video-renderer',
    title: 'Code Video Renderer: Camera Follow Setup',
    image: 'Code Video Renderer.png',
    width: 1366,
    height: 700,
    alt: 'Code Video Renderer Camera Follow Setup displaying animated code rendering workflow',
    tag: 'Archive Tooling',
    summary:
      'CodeVideoRenderer setup featuring dynamic camera-follow motion and documentation for producing cleaner technical code walkthrough videos.',
    links: [
      { label: 'View Code Repository', url: 'https://github.com/JPB17387/Camera-Follow-Animation.git' },
    ],
  },
  {
    id: 'dev-velocity',
    title: 'DevVelocity',
    image: 'DevVelocity.png',
    width: 1044,
    height: 969,
    alt: 'DevVelocity offline-first VS Code productivity extension interface preview',
    tag: 'VS Code Extension',
    summary:
      'Offline-first VS Code extension that logs developer coding sessions locally so engineers can review productivity trends without external telemetry.',
    links: [
      { label: 'View Code Repository', url: 'https://github.com/JPB17387/DevVelocity' },
      { label: 'Visit Live Website', url: 'https://jpb17387.github.io/DevVelocity/landingpage.html' },
    ],
  },
];

export const HACKATHONS = [
  {
    id: 'codesprout-2025',
    title: "CodeSprout Beginner's Hackathon 2025",
    role: 'Founder / Organizer / Manager / Judge',
    image: 'CodeSprout 2025.png',
    width: 1353,
    height: 632,
    alt: "CodeSprout Beginner's Hackathon 2025 event banner on Devpost",
    summary:
      'Month-long, beginner-focused online coding event challenging students and first-time builders to ship creative projects using vanilla HTML, CSS, and JavaScript, featuring mentors and judges from IT education, Meta, and Microsoft.',
    url: 'https://codesprout.devpost.com/',
  },
  {
    id: 'codesprout-2026',
    title: "CodeSprout Beginner's Hackathon 2026",
    role: 'Organizer / Manager / Judge',
    image: 'CodeSprout 2026.png',
    width: 1345,
    height: 635,
    alt: "CodeSprout Beginner's Hackathon 2026 event banner on Devpost",
    summary:
      '15-day practical build sprint where emerging developers design and ship user-friendly web or mobile applications solving everyday problems.',
    url: 'https://codesprout-hackathon-2026.devpost.com/',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Full-Stack & Systems Engineering',
    description:
      'Building end-to-end web platforms and local-first tools with clean API boundaries, relational integrity, and practical security controls.',
    items: ['React 18 & Vite', 'Next.js 14', 'Node.js & Express', 'MySQL 8.0 & SQLite', 'REST APIs & RBAC', 'ExcelJS / SheetJS / jsPDF'],
  },
  {
    title: 'UI Engineering & Computer Vision',
    description:
      'Crafting responsive dark-theme interfaces, accessible navigation, and real-time Python/OpenCV interactive pipelines.',
    items: ['Tailwind CSS', 'HTML5 & Modern CSS', 'JavaScript (ES2023+)', 'Python, OpenCV & MediaPipe', 'Java Swing (WindowBuilder)', 'Accessibility & Motion Safety'],
  },
  {
    title: 'Virtual Assistance & Operations',
    description:
      'Supporting small businesses, coaches, and technical teams with reliable non-voice execution, documentation, and workflow coordination.',
    items: ['Data Organization & Spreadsheets', 'WordPress & Wix Setup', 'Technical Support & Troubleshooting', 'Social Media Scheduling', 'Hackathon Coordination', 'Research & QA'],
  },
];
