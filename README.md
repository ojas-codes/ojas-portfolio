# Ojas Malhotra — Developer Portfolio

An interactive, 3D-enhanced personal developer portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Three.js**.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)

---

## Highlights

- **Code-Split Three.js WebGL Canvases** — Lazy-loaded via a curated [`src/three-subset.js`](src/three-subset.js) module with viewport-aware pausing, instanced meshes, delta-time animation loops, and custom GPU shaders.
- **Interactive 3D Skills Constellation** — 12 core skills distributed on a 3D Fibonacci sphere with compositor-only transforms and dynamic canvas web connections.
- **Holographic Portrait Stage & 3D Tilt Cards** — Ref-driven 3D perspective tilt for the portrait stage and flagship project showcases (**ResearchPilot** & **NovaFlow Revenue Analytics**).
- **Zero Re-Render Micro-Interactions** — Custom cursor and magnetic buttons powered by `requestAnimationFrame` without triggering React state re-renders.
- **Live GitHub Activity** — Fetches public repositories for [`@ojas-codes`](https://github.com/ojas-codes) directly from the GitHub API with an honest fallback if rate-limited or offline.
- **Sticky HUD Navigation & Web Audio SFX** — `IntersectionObserver`-driven scroll spy and optional toggleable Web Audio API sound effects.
- **Accessibility First** — Respects `prefers-reduced-motion` across WebGL scenes, animations, and transitions.

---

## Sections

| Section | Description |
| --- | --- |
| **About** | Introduction, holographic portrait stage, and developer overview |
| **Skills** | Interactive 3D constellation covering Python, JavaScript, React.js, FastAPI, LangChain, LangGraph, RAG, MCP, LLM APIs, SQL, Git & GitHub, and Docker |
| **Projects** | Flagship architectural pipeline showcases featuring **ResearchPilot** (Agentic RAG Research Assistant) and **NovaFlow Revenue Analytics** (SaaS Revenue & Retention Intelligence) |
| **Experience** | Internship timeline (CRIS & IRCTC) |
| **GitHub** | Live public repository feed and contribution graph link for `@ojas-codes` |
| **Contact** | Interactive contact modal and direct social links |

---

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Space Grotesk, Inter, JetBrains Mono
- **3D / Graphics:** Three.js (tree-shaken subset) & HTML5 Canvas
- **Icons:** Lucide React
- **Linting:** ESLint 10 with `eslint-plugin-react-hooks` & `eslint-plugin-react-refresh`

---

## Project Structure

```text
ojas-portfolio/
├── public/
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   ├── favicon.png
│   └── icons.svg
├── src/
│   ├── assets/             # Portrait and vector assets
│   ├── App.jsx             # Main portfolio sections, 3D canvases & interactions
│   ├── App.css             # Custom component styles & responsive rules
│   ├── index.css           # Tailwind CSS entry & keyframe animations
│   ├── main.jsx            # React root mount
│   └── three-subset.js     # Curated Three.js exports for smaller bundles
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/ojas-codes/ojas-portfolio.git
cd ojas-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Author

**Ojas Malhotra**  
- GitHub: [@ojas-codes](https://github.com/ojas-codes)
- LinkedIn: [Ojas Malhotra](https://www.linkedin.com/in/ojas-malhotra-05b0b5287/)
- Email: [malhotraojas123@gmail.com](mailto:malhotraojas123@gmail.com)
