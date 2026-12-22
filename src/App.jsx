import { useState, useEffect, useRef, useCallback, memo } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Mail,
  Volume2,
  VolumeX,
  Menu,
  X,
  Upload,
  Workflow,
  Bot,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Send,
  GraduationCap,
  MapPin,
  Calendar,
  Cpu,
  Sparkles,
  RotateCcw,
  Database,
  BarChart3,
  FlaskConical
} from 'lucide-react';

// lucide-react v1 removed brand icons, so these are defined locally.
const Github = ({ className = '', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = '', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// DATA CONSTANTS (STRICTLY FACTUAL — NO FABRICATED METRICS OR LINKS)
// ============================================================================

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'github', label: 'GITHUB' },
  { id: 'contact', label: 'CONTACT' }
];

const SKILLS_DATA = [
  {
    name: 'Python',
    category: 'CORE LANGUAGE',
    accent: 'cyan',
    description:
      'Primary language for AI engineering, agentic orchestration, data pipelines, and backend services.'
  },
  {
    name: 'JavaScript',
    category: 'CORE LANGUAGE',
    accent: 'violet',
    description:
      'Interactive web engineering, asynchronous client workflows, and dynamic browser interfaces.'
  },
  {
    name: 'React.js',
    category: 'FRONTEND',
    accent: 'cyan',
    description:
      'Component-driven UI architecture for responsive, real-time AI applications and developer tools.'
  },
  {
    name: 'FastAPI',
    category: 'BACKEND',
    accent: 'cyan',
    description:
      'High-performance async Python API framework for serving LLM pipelines and authenticated backends.'
  },
  {
    name: 'LangChain',
    category: 'AI & AGENTS',
    accent: 'violet',
    description:
      'Modular framework for composing LLM chains, structured outputs, retrievers, and tool integrations.'
  },
  {
    name: 'LangGraph',
    category: 'AI & AGENTS',
    accent: 'violet',
    description:
      'Stateful, graph-based multi-step agent orchestration with cyclic reasoning and tool execution.'
  },
  {
    name: 'RAG',
    category: 'AI & RETRIEVAL',
    accent: 'cyan',
    description:
      'Retrieval-Augmented Generation combining hybrid search, embeddings, and grounded citation synthesis.'
  },
  {
    name: 'MCP',
    category: 'AI PROTOCOL',
    accent: 'violet',
    description:
      'Model Context Protocol for connecting LLMs cleanly to external servers, tools, and live data sources.'
  },
  {
    name: 'LLM APIs',
    category: 'GENAI',
    accent: 'cyan',
    description:
      'Integration, prompt engineering, function calling, and evaluation across foundation model APIs.'
  },
  {
    name: 'SQL',
    category: 'DATA',
    accent: 'violet',
    description:
      'Relational schema design, structured querying, and persistent storage for web and AI platforms.'
  },
  {
    name: 'Git & GitHub',
    category: 'WORKFLOW',
    accent: 'cyan',
    description:
      'Version control, branching workflows, collaborative code review, and open-source publishing.'
  },
  {
    name: 'Docker',
    category: 'INFRASTRUCTURE',
    accent: 'violet',
    description:
      'Containerized packaging for reproducible AI services, FastAPI backends, and deployment pipelines.'
  }
];

// Fibonacci sphere distribution for 12 equidistant 3D nodes (computed once)
const SKILL_BASE_POINTS = SKILLS_DATA.map((skill, i) => {
  const n = SKILLS_DATA.length;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return {
    skill,
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta)
  };
});

const PROJECTS_DATA = [
  {
    id: 'researchpilot',
    index: '01',
    badge: 'FLAGSHIP SYSTEM',
    title: 'ResearchPilot',
    subtitle: 'AGENTIC RAG RESEARCH ASSISTANT',
    description:
      'Agentic RAG research assistant engineered for hybrid retrieval, reciprocal rank fusion, tool-assisted synthesis, and verifiable citations.',
    features: [
      'Agentic RAG research assistant',
      'Hybrid retrieval using BM25 and vector embeddings',
      'Reciprocal Rank Fusion (RRF)',
      'LLM-powered tool calling',
      'Citation validation and evaluation pipeline'
    ],
    tech: [
      'Python',
      'LangGraph',
      'RAG',
      'BM25',
      'Vector Embeddings',
      'LLM APIs',
      'FastAPI'
    ],
    githubUrl: 'https://github.com/ojas-codes/research-pilot'
  },
  {
    id: 'novaflow',
    index: '02',
    badge: 'ANALYTICS PLATFORM',
    title: 'NovaFlow Revenue Analytics',
    subtitle: 'SAAS REVENUE & RETENTION INTELLIGENCE',
    description:
      'End-to-end SaaS growth, churn diagnostics, unit economics, and A/B experimentation analytics platform powered by a PostgreSQL 16 star-schema warehouse and interactive executive BI dashboard.',
    features: [
      'PostgreSQL 16 star-schema data warehouse with automated ETL quality audit',
      '6 production SQL analytics scripts (MRR waterfall, NRR/GRR, cohort retention, RFM health)',
      'Statistical A/B experimentation engine (SRM check, Z-tests, Chi-square, subgroup lift)',
      'Interactive 6-tab Executive BI Dashboard with live slice filters and cohort heatmap',
      'Churn driver diagnostics and 30-day pre-churn usage decay early-warning model'
    ],
    tech: [
      'Python',
      'PostgreSQL 16',
      'SQL',
      'A/B Testing',
      'ETL',
      'BI Dashboard',
      'Docker'
    ],
    githubUrl: 'https://github.com/ojas-codes/novaflow-revenue-analytics',
    liveUrl: 'https://ojas-codes.github.io/novaflow-revenue-analytics/'
  }
];

const EXPERIENCE_DATA = [
  {
    id: 'cris',
    role: 'Frontend Developer Intern',
    organization: 'CRIS',
    meta: 'New Delhi, India | 2026',
    status: '2026'
  },
  {
    id: 'irctc',
    role: 'Frontend Intern',
    organization: 'IRCTC',
    meta: '2025',
    status: '2025'
  }
];

// ============================================================================
// UTILITY HOOKS (REDUCED MOTION, CODE-SPLIT THREE.JS LOADER, WEB AUDIO SFX)
// ============================================================================

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(getInitialReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  return reduced;
}

let cachedThreePromise = null;
function loadThree() {
  if (!cachedThreePromise) {
    cachedThreePromise = import('./three-subset.js');
  }
  return cachedThreePromise;
}

function useThreeModule() {
  const [three, setThree] = useState(null);

  useEffect(() => {
    let active = true;
    loadThree()
      .then((mod) => {
        if (active) setThree(mod);
      })
      .catch(() => {
        // Gracefully fall back if WebGL / Three fails to load
      });
    return () => {
      active = false;
    };
  }, []);

  return three;
}

function useSynthSfx() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const ctxRef = useRef(null);

  const ensureCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume();
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playBlip = useCallback(
    (freq = 640, duration = 0.06, type = 'sine') => {
      if (!enabledRef.current) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.28, ctx.currentTime + duration);
        gain.gain.setValueAtTime(0.045, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch {
        // Ignore audio errors on restricted devices
      }
    },
    [ensureCtx]
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      enabledRef.current = next;
      if (next) {
        const ctx = ensureCtx();
        if (ctx) {
          try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.1);
          } catch {
            // Ignore
          }
        }
      }
      return next;
    });
  }, [ensureCtx]);

  return { enabled, toggle, playBlip };
}

// ============================================================================
// CUSTOM CURSOR & MAGNETIC BUTTON (ZERO REACT RE-RENDERS, DELTA-TIME RAF)
// ============================================================================

const CustomCursor = memo(function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let targetScale = 1;
    let visible = false;
    let hovering = false;
    let lastTarget = null;
    let rafId = 0;
    let lastTime = 0;

    const step = (now) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const posEase = 1 - Math.exp(-15 * dt);
      const scaleEase = 1 - Math.exp(-18 * dt);

      ringX += (mouseX - ringX) * posEase;
      ringY += (mouseY - ringY) * posEase;
      ringScale += (targetScale - ringScale) * scaleEase;

      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${ringScale.toFixed(4)})`;

      const settled =
        Math.abs(mouseX - ringX) < 0.08 &&
        Math.abs(mouseY - ringY) < 0.08 &&
        Math.abs(targetScale - ringScale) < 0.002;

      if (settled) {
        ringX = mouseX;
        ringY = mouseY;
        ringScale = targetScale;
        ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${ringScale})`;
        rafId = 0;
        lastTime = 0;
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    const schedule = () => {
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const isInteractive = Boolean(
          e.target &&
            e.target.closest &&
            e.target.closest('a, button, [data-cursor="pointer"], input, textarea')
        );
        if (isInteractive !== hovering) {
          hovering = isInteractive;
          targetScale = hovering ? 1.45 : 1;
          ring.dataset.hovering = hovering ? 'true' : 'false';
        }
      }

      schedule();
    };

    const onLeave = () => {
      visible = false;
      hovering = false;
      targetScale = 1;
      lastTarget = null;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      ring.dataset.hovering = 'false';
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        ref={ringRef}
        data-hovering="false"
        className="custom-cursor-ring fixed top-0 left-0 w-9 h-9 rounded-full border"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22D3EE] transition-opacity duration-200"
        style={{ opacity: 0 }}
      />
    </div>
  );
});

function MagneticButton({ children, className = '', onClick, href, target, rel, type = 'button' }) {
  const elRef = useRef(null);
  const animRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, rafId: 0, lastTime: 0, rect: null });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const state = animRef.current;
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, []);

  const schedule = useCallback(() => {
    const state = animRef.current;
    if (state.rafId) return;

    const tick = (now) => {
      const el = elRef.current;
      if (!el) {
        state.rafId = 0;
        return;
      }
      const dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.05) : 1 / 60;
      state.lastTime = now;

      const ease = 1 - Math.exp(-16 * dt);
      state.cx += (state.tx - state.cx) * ease;
      state.cy += (state.ty - state.cy) * ease;

      if (Math.abs(state.tx - state.cx) < 0.05 && Math.abs(state.ty - state.cy) < 0.05) {
        state.cx = state.tx;
        state.cy = state.ty;
        el.style.transform =
          state.cx === 0 && state.cy === 0
            ? ''
            : `translate3d(${state.cx.toFixed(2)}px, ${state.cy.toFixed(2)}px, 0)`;
        state.rafId = 0;
        state.lastTime = 0;
        return;
      }

      el.style.transform = `translate3d(${state.cx.toFixed(2)}px, ${state.cy.toFixed(2)}px, 0)`;
      state.rafId = requestAnimationFrame(tick);
    };

    state.lastTime = 0;
    state.rafId = requestAnimationFrame(tick);
  }, []);

  const handleEnter = () => {
    if (reducedMotion || !elRef.current) return;
    animRef.current.rect = elRef.current.getBoundingClientRect();
  };

  const handleMove = (e) => {
    if (reducedMotion || !elRef.current) return;
    const rect = animRef.current.rect || elRef.current.getBoundingClientRect();
    animRef.current.tx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    animRef.current.ty = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    schedule();
  };

  const handleLeave = () => {
    animRef.current.rect = null;
    animRef.current.tx = 0;
    animRef.current.ty = 0;
    schedule();
  };

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onClick={onClick}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={className}
    >
      {children}
    </button>
  );
}

// ============================================================================
// PRELOADER OVERLAY (GPU-COMPOSITED SCALE-X BAR — NO LAYOUT WIDTH INTERVAL)
// ============================================================================

function Preloader({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 460);
    const doneTimer = setTimeout(onComplete, 780);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#06090F] flex flex-col items-center justify-center transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="w-16 h-16 rounded-full border border-cyan-400/40 flex items-center justify-center mb-5 relative">
          <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin" />
          <span className="font-space font-bold text-lg text-white tracking-wider">OM</span>
        </div>
        <div className="font-mono text-[11px] tracking-[0.28em] text-cyan-300 uppercase mb-3">
          INITIALIZING NEURAL INTERFACE
        </div>
        <div className="w-48 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div className="w-full h-full origin-left bg-gradient-to-r from-cyan-400 to-violet-500 animate-preloader-bar" />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// THREE.JS WEBGL CANVASES (VIEWPORT-PAUSED, INSTANCED, DELTA-TIME, GPU SHADER)
// ============================================================================

const HeroNeuralSphereCanvas = memo(function HeroNeuralSphereCanvas({ THREE }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!THREE || !containerRef.current) return;
    const container = containerRef.current;

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 6.4 : 5.4);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Metallic Geodesic Wireframe Lattice
    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const wireMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.22,
      wireframe: true,
      transparent: true,
      opacity: 0.72
    });
    const outerMesh = new THREE.Mesh(icoGeo, wireMat);
    group.add(outerMesh);

    // Inner Glowing Neural Core
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0e7490,
      emissiveIntensity: 0.85,
      metalness: 0.7,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Interconnected Metallic Nodes at Vertices via a single InstancedMesh (1 draw call)
    const posAttr = icoGeo.attributes.position;
    const seen = new Set();
    const uniqueVerts = [];
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueVerts.push([vx, vy, vz]);
      }
    }

    const nodeGeo = new THREE.SphereGeometry(0.085, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.15,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.28
    });
    const nodesInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVerts.length);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < uniqueVerts.length; i++) {
      const [vx, vy, vz] = uniqueVerts[i];
      dummy.position.set(vx, vy, vz);
      dummy.updateMatrix();
      nodesInstanced.setMatrixAt(i, dummy.matrix);
    }
    nodesInstanced.instanceMatrix.needsUpdate = true;
    group.add(nodesInstanced);

    // Thin Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.009, 10, 84);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.42
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, 0.35, 0);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.007, 10, 84);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.34
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.2, -0.5, 0.4);
    group.add(ring2);

    // Floating Ambient Particles
    const particleCount = isMobile ? 55 : 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.0 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.032,
      transparent: true,
      opacity: 0.7
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Realistic Multi-Tone Lighting (decay = 0 matches crisp metallic illumination)
    const ambient = new THREE.AmbientLight(0x94a3b8, 1.0);
    scene.add(ambient);

    const cyanLight = new THREE.PointLight(0x22d3ee, 3.2, 22, 0);
    cyanLight.position.set(4, 3, 4);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 2.8, 22, 0);
    violetLight.position.set(-4, -2, 3);
    scene.add(violetLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
    rimLight.position.set(0, 5, -3);
    scene.add(rimLight);

    let targetX = 0;
    let targetY = 0;
    let isVisible = true;
    let rafId = 0;
    let elapsed = 0;
    let lastTime = 0;
    let spinY = 0;

    const onPointerMove = (e) => {
      if (!isVisible) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.65;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        const w = container.clientWidth || 500;
        const h = container.clientHeight || 500;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reducedMotion) renderer.render(scene, camera);
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener('resize', handleResize);

    const animate = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      elapsed += dt;

      if (!reducedMotion) {
        const damp = 1 - Math.exp(-3.2 * dt);
        spinY += 0.2 * dt;
        group.rotation.y += (spinY + targetX - group.rotation.y) * damp;
        group.rotation.x += (targetY - group.rotation.x) * damp;
        coreMesh.rotation.y -= 0.48 * dt;
        coreMesh.rotation.z += 0.3 * dt;
        ring1.rotation.z += 0.15 * dt;
        ring2.rotation.z -= 0.12 * dt;
        particles.rotation.y = elapsed * 0.04;
        group.position.y = Math.sin(elapsed * 0.9) * 0.1;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;
    if (io) io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (io) io.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      icoGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [THREE, reducedMotion]);

  return <div ref={containerRef} className="w-full h-full pointer-events-none" />;
});

const AboutSculptureCard = memo(function AboutSculptureCard({ THREE }) {
  const containerRef = useRef(null);
  const rotXRef = useRef(null);
  const rotYRef = useRef(null);
  const coreZRef = useRef(null);
  const [initialized, setInitialized] = useState(false);
  const reducedMotion = useReducedMotion();

  // Lazy-mount WebGL context only once the section approaches viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setInitialized(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInitialized(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!THREE || !initialized || !containerRef.current) return;
    const container = containerRef.current;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const octGeo = new THREE.OctahedronGeometry(1.45, 1);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
      metalness: 0.8,
      roughness: 0.2
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    group.add(octMesh);

    const innerGeo = new THREE.DodecahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.7,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.88
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    const l1 = new THREE.PointLight(0x22d3ee, 3.0, 20, 0);
    l1.position.set(4, 3, 4);
    scene.add(l1);
    const l2 = new THREE.PointLight(0x8b5cf6, 3.0, 20, 0);
    l2.position.set(-4, -3, 3);
    scene.add(l2);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let inertiaX = 0;
    let inertiaY = 0;
    let isVisible = true;
    let rafId = 0;
    let lastTime = 0;
    let lastTelemetryTime = 0;

    const el = renderer.domElement;

    const onPointerDown = (e) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      inertiaX = 0;
      inertiaY = 0;
      el.setPointerCapture?.(e.pointerId);
      startLoop();
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      inertiaY = dx * 0.008;
      inertiaX = dy * 0.008;
      group.rotation.y += inertiaY;
      group.rotation.x += inertiaX;
      prevX = e.clientX;
      prevY = e.clientY;
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture?.(e.pointerId);
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);

    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        const w = container.clientWidth || 380;
        const h = container.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reducedMotion) renderer.render(scene, camera);
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener('resize', handleResize);

    const animate = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (!reducedMotion && !dragging) {
        const decay = Math.exp(-5 * dt);
        inertiaX *= decay;
        inertiaY *= decay;
        group.rotation.y += 0.33 * dt + inertiaY;
        group.rotation.x += 0.15 * dt + inertiaX;
        innerMesh.rotation.y -= 0.48 * dt;
      }

      // Direct DOM text updates at ~6 Hz — zero React re-renders!
      if (now - lastTelemetryTime >= 160) {
        lastTelemetryTime = now;
        if (rotXRef.current) rotXRef.current.textContent = (group.rotation.x % 6.28).toFixed(2);
        if (rotYRef.current) rotYRef.current.textContent = (group.rotation.y % 6.28).toFixed(2);
        if (coreZRef.current) coreZRef.current.textContent = (innerMesh.rotation.y % 6.28).toFixed(2);
      }

      renderer.render(scene, camera);
      if (!reducedMotion || dragging) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    function startLoop() {
      if (reducedMotion && !dragging) {
        renderer.render(scene, camera);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(animate);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    }

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;
    if (io) io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (io) io.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      octGeo.dispose();
      octMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      renderer.dispose();
      if (el && container.contains(el)) container.removeChild(el);
    };
  }, [THREE, initialized, reducedMotion]);

  return (
    <div className="rounded-2xl bg-[#090E18]/90 border border-cyan-400/20 p-5">
      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase pb-3 border-b border-white/10">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <Cpu className="w-3.5 h-3.5" />
          NEURAL_PRISM // INTERACTIVE
        </span>
        <span>DRAG TO ROTATE</span>
      </div>

      <div
        ref={containerRef}
        data-cursor="pointer"
        className="w-full h-[300px] sm:h-[340px] cursor-grab active:cursor-grabbing touch-none"
      />

      <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>
          ROT_X: <span ref={rotXRef}>0.00</span>
        </span>
        <span>
          ROT_Y: <span ref={rotYRef}>0.00</span>
        </span>
        <span>
          CORE_Z: <span ref={coreZRef}>0.00</span>
        </span>
      </div>
    </div>
  );
});

const ContactWaveCanvas = memo(function ContactWaveCanvas({ THREE }) {
  const containerRef = useRef(null);
  const [initialized, setInitialized] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setInitialized(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInitialized(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!THREE || !initialized || !containerRef.current) return;
    const container = containerRef.current;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 3.8, 8.5);
    camera.lookAt(0, 0, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setSize(width, height);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const cols = 36;
    const rows = 20;
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const gridCoords = new Float32Array(count * 2);
    let idx = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        positions[idx * 3] = (x - cols / 2) * 0.55;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = (z - rows / 2) * 0.55;
        gridCoords[idx * 2] = x;
        gridCoords[idx * 2 + 1] = z;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aGrid', new THREE.BufferAttribute(gridCoords, 2));

    // Compute the wave displacement on the GPU (zero CPU loop or buffer uploads per frame)
    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr }
    };

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `
        attribute vec2 aGrid;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vec3 pos = position;
          pos.y = sin(aGrid.x * 0.35 + uTime * 1.4) * 0.35 + cos(aGrid.y * 0.4 + uTime) * 0.25;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = clamp((24.0 / -mvPosition.z) * uPixelRatio, 1.5, 6.0);
        }
      `,
      fragmentShader: `
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.2, dist) * 0.65;
          gl_FragColor = vec4(0.133, 0.827, 0.933, alpha);
        }
      `
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let isVisible = true;
    let rafId = 0;
    let lastTime = 0;

    let resizeRaf = 0;
    const handleResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        const w = container.clientWidth || 900;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (reducedMotion) renderer.render(scene, camera);
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener('resize', handleResize);

    const animate = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (!reducedMotion) {
        uniforms.uTime.value += dt;
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;
    if (io) io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (io) io.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [THREE, initialized, reducedMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-65" />
  );
});

// ============================================================================
// HOLOGRAPHIC PORTRAIT STAGE (SEPARATED FLOAT + REF-DRIVEN 3D TILT)
// ============================================================================

const HolographicPortrait = memo(function HolographicPortrait({ playBlip }) {
  const [photoUrl, setPhotoUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef(null);
  const tiltRef = useRef(null);
  const fileInputRef = useRef(null);
  const tiltAnimRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, rafId: 0, lastTime: 0, rect: null });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const state = tiltAnimRef.current;
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, []);

  const scheduleTilt = useCallback(() => {
    const state = tiltAnimRef.current;
    if (state.rafId) return;

    const tick = (now) => {
      const el = tiltRef.current;
      if (!el) {
        state.rafId = 0;
        return;
      }
      const dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.05) : 1 / 60;
      state.lastTime = now;

      const ease = 1 - Math.exp(-12 * dt);
      state.cx += (state.tx - state.cx) * ease;
      state.cy += (state.ty - state.cy) * ease;

      if (Math.abs(state.tx - state.cx) < 0.03 && Math.abs(state.ty - state.cy) < 0.03) {
        state.cx = state.tx;
        state.cy = state.ty;
        el.style.transform =
          state.cx === 0 && state.cy === 0
            ? ''
            : `perspective(1000px) rotateX(${state.cy.toFixed(2)}deg) rotateY(${state.cx.toFixed(2)}deg)`;
        state.rafId = 0;
        state.lastTime = 0;
        return;
      }

      el.style.transform = `perspective(1000px) rotateX(${state.cy.toFixed(2)}deg) rotateY(${state.cx.toFixed(2)}deg)`;
      state.rafId = requestAnimationFrame(tick);
    };

    state.lastTime = 0;
    state.rafId = requestAnimationFrame(tick);
  }, []);

  const handleFile = useCallback(
    (file) => {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (typeof ev.target?.result === 'string') {
          setPhotoUrl(ev.target.result);
          playBlip?.(780, 0.08, 'triangle');
        }
      };
      reader.readAsDataURL(file);
    },
    [playBlip]
  );

  const onPointerEnter = () => {
    if (reducedMotion || !stageRef.current) return;
    tiltAnimRef.current.rect = stageRef.current.getBoundingClientRect();
  };

  const onPointerMove = (e) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = tiltAnimRef.current.rect || stageRef.current.getBoundingClientRect();
    tiltAnimRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    tiltAnimRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    scheduleTilt();
  };

  const onPointerLeave = () => {
    tiltAnimRef.current.rect = null;
    tiltAnimRef.current.tx = 0;
    tiltAnimRef.current.ty = 0;
    scheduleTilt();
  };

  return (
    <div
      ref={stageRef}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      className={`relative w-full max-w-[430px] mx-auto select-none transition-transform duration-300 ${
        isDragging ? 'scale-[1.02]' : ''
      }`}
    >
      {/* Hidden file input for real portrait upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {/* Ambient Volumetric Glow Behind Portrait (pure radial gradient — zero blur pass) */}
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.2)_0%,rgba(139,92,246,0.12)_42%,transparent_70%)]" />

      {/* Top-Right HUD Callout */}
      <div className="hidden sm:flex items-center gap-2 absolute -top-2 right-0 z-30 font-mono text-[10px] tracking-widest text-cyan-300/90">
        <span className="w-8 h-[1px] bg-cyan-400/60" />
        <div className="text-right leading-tight">
          <div>HOLO_PROJ // OJAS.M</div>
          <div className="text-slate-400">
            {photoUrl ? 'FACIAL_SCAN: 100% VERIFIED' : 'PORTRAIT_SCAN: READY'}
          </div>
        </div>
      </div>

      {/* Rotating Outer HUD Targeting Arcs (separate compositor-friendly SVGs) */}
      <div className="pointer-events-none absolute inset-x-4 top-6 bottom-16 flex items-center justify-center">
        <svg
          viewBox="0 0 360 360"
          className="absolute w-full h-full max-w-[340px] opacity-55 animate-spin-slow"
        >
          <circle
            cx="180"
            cy="180"
            r="158"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1"
            strokeDasharray="60 40 16 30"
          />
        </svg>
        <svg
          viewBox="0 0 360 360"
          className="absolute w-full h-full max-w-[340px] opacity-55 animate-spin-reverse"
        >
          <circle
            cx="180"
            cy="180"
            r="142"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1"
            strokeDasharray="24 55 12 40"
          />
        </svg>
      </div>

      {/* Outer Float Wrapper (compositor translate3d) — separated from 3D tilt so transforms never collide */}
      <div className="relative z-10 animate-holo-float">
        {/* Inner 3D-Tilting Hologram Projection Container (driven directly via ref) */}
        <div ref={tiltRef} className="pt-6 pb-8 flex flex-col items-center">
          <div
            className="relative w-[290px] sm:w-[340px] h-[340px] sm:h-[395px] overflow-hidden animate-holo-reveal"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 72% at 50% 42%, #000 58%, rgba(0,0,0,0.45) 78%, transparent 98%)',
              maskImage:
                'radial-gradient(ellipse 68% 72% at 50% 42%, #000 58%, rgba(0,0,0,0.45) 78%, transparent 98%)'
            }}
          >
            <div className="relative w-full h-full animate-holo-flicker">
              {photoUrl ? (
                <>
                  {/* Chromatic RGB Separation Ghost Layers */}
                  <img
                    src={photoUrl}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-35 mix-blend-screen translate-x-[3px] -translate-y-[1px]"
                    style={{ filter: 'hue-rotate(175deg) saturate(1.8) brightness(1.1) blur(0.6px)' }}
                  />
                  <img
                    src={photoUrl}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-30 mix-blend-screen -translate-x-[3px] translate-y-[1px]"
                    style={{ filter: 'hue-rotate(255deg) saturate(2) brightness(1.05) blur(0.6px)' }}
                  />

                  {/* Primary Realistic Portrait Layer (Preserves Actual Face) */}
                  <img
                    src={photoUrl}
                    alt="Ojas Malhotra holographic projection"
                    className="relative z-10 w-full h-full object-cover object-top"
                    style={{
                      filter:
                        'contrast(1.08) brightness(1.04) saturate(0.95) drop-shadow(0 0 18px rgba(34,211,238,0.45))'
                    }}
                  />

                  {/* Subtle Cyan/Violet Rim Illumination Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20 mix-blend-screen opacity-40"
                    style={{
                      background:
                        'linear-gradient(125deg, rgba(139,92,246,0.38) 0%, transparent 42%, rgba(34,211,238,0.48) 100%)'
                    }}
                  />
                </>
              ) : (
                /* Default Holographic AI Engineer Wireframe Bust until Real Photo is Dropped/Loaded */
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-cyan-500/10 via-violet-500/10 to-transparent">
                  <svg
                    viewBox="0 0 300 340"
                    className="w-full h-full drop-shadow-[0_0_22px_rgba(34,211,238,0.55)]"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="holoBustGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.9" />
                        <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    {/* Shoulders & Torso */}
                    <path
                      d="M42 320 C52 246, 95 224, 124 212 L150 232 L176 212 C205 224, 248 246, 258 320"
                      stroke="url(#holoBustGrad)"
                      strokeWidth="2"
                      fill="rgba(34,211,238,0.08)"
                    />
                    {/* Neck */}
                    <path
                      d="M128 182 L124 214 L150 232 L176 214 L172 182"
                      stroke="#22D3EE"
                      strokeWidth="1.5"
                      fill="rgba(139,92,246,0.08)"
                    />
                    {/* Head & Hair Contour */}
                    <path
                      d="M102 128 C100 72, 122 48, 154 50 C186 52, 204 78, 200 132 C198 164, 178 192, 150 194 C122 192, 104 162, 102 128 Z"
                      stroke="url(#holoBustGrad)"
                      strokeWidth="2.2"
                      fill="rgba(34,211,238,0.1)"
                    />
                    {/* Glasses Outline */}
                    <rect
                      x="114"
                      y="112"
                      width="32"
                      height="20"
                      rx="5"
                      stroke="#67E8F9"
                      strokeWidth="2"
                      fill="rgba(34,211,238,0.15)"
                    />
                    <rect
                      x="156"
                      y="112"
                      width="32"
                      height="20"
                      rx="5"
                      stroke="#67E8F9"
                      strokeWidth="2"
                      fill="rgba(34,211,238,0.15)"
                    />
                    <line x1="146" y1="120" x2="156" y2="120" stroke="#67E8F9" strokeWidth="2" />
                    {/* Neural Mesh Facial Nodes */}
                    <path
                      d="M118 152 L150 166 L182 152 M150 96 L150 166 M124 176 L150 184 L176 176"
                      stroke="#22D3EE"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    {/* Pendant Detail */}
                    <path
                      d="M132 218 L150 264 L168 218"
                      stroke="#E2E8F0"
                      strokeOpacity="0.7"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M150 264 L145 273 L155 273 Z M150 273 L145 282 L155 282 Z"
                      stroke="#22D3EE"
                      strokeWidth="1.3"
                    />
                  </svg>
                  <div className="absolute bottom-8 px-3 py-1 rounded bg-[#06090F]/85 border border-cyan-400/40 font-mono text-[10px] tracking-widest text-cyan-300">
                    DROP OR LOAD YOUR REAL PHOTO
                  </div>
                </div>
              )}
            </div>

            {/* Horizontal CRT Hologram Scanlines */}
            <div className="pointer-events-none absolute inset-0 z-30 holo-scanlines opacity-55" />

            {/* Moving Laser Scan Bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 z-30 bg-gradient-to-b from-transparent via-cyan-300/25 to-transparent animate-holo-scan" />

            {/* Bottom Volumetric Fade Into Emitter Beam */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-30 bg-gradient-to-t from-[#06090F] via-[#06090F]/65 to-transparent" />
          </div>

          {/* Upward Volumetric Projection Beam */}
          <div
            className="pointer-events-none -mt-10 w-[260px] sm:w-[310px] h-16 opacity-80"
            style={{
              background:
                'linear-gradient(to top, rgba(34,211,238,0.45), rgba(34,211,238,0.06) 75%, transparent)',
              clipPath: 'polygon(18% 100%, 82% 100%, 100% 0%, 0% 0%)'
            }}
          />

          {/* Metallic Sci-Fi Projector Emitter Pad */}
          <div className="relative -mt-3 flex flex-col items-center">
            <div className="relative w-56 sm:w-64 h-11 rounded-[50%] bg-gradient-to-b from-[#1E293B] to-[#0B1120] border border-cyan-400/55 shadow-[0_0_35px_rgba(34,211,238,0.45)] flex items-center justify-center">
              <div className="w-40 sm:w-44 h-6 rounded-[50%] bg-[#06090F] border border-cyan-300/70 flex items-center justify-center shadow-[inset_0_0_16px_rgba(34,211,238,0.75)]">
                <div className="w-24 sm:w-28 h-3 rounded-[50%] bg-cyan-300/80 blur-[2px]" />
              </div>
            </div>

            {/* Interactive Real Photo Upload / Reset Controls */}
            <div className="mt-4 flex items-center gap-2.5 z-30">
              <button
                type="button"
                onClick={() => {
                  playBlip?.(620, 0.06);
                  fileInputRef.current?.click();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/40 font-mono text-[10px] tracking-widest text-cyan-200 uppercase transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-cyan-300" />
                <span>{photoUrl ? 'CHANGE REAL PHOTO' : 'LOAD REAL PHOTO'}</span>
              </button>
              {photoUrl && (
                <button
                  type="button"
                  onClick={() => {
                    playBlip?.(480, 0.05);
                    setPhotoUrl(null);
                  }}
                  title="Reset hologram"
                  className="p-1.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-slate-300 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// ============================================================================
// INTERACTIVE 3D SKILLS CONSTELLATION (COMPOSITOR-ONLY TRANSFORM + CANVAS WEB)
// ============================================================================

const SkillsConstellation3D = memo(function SkillsConstellation3D({ playBlip }) {
  const [activeSkill, setActiveSkill] = useState(SKILLS_DATA[0]);
  const activeSkillNameRef = useRef(SKILLS_DATA[0].name);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);
  const lastZRefs = useRef([]);
  const rotRef = useRef({ x: 0.22, y: 0.35, vx: 0, vy: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    activeSkillNameRef.current = activeSkill.name;
  }, [activeSkill]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    const logicalW = 420;
    const logicalH = 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    ctx?.scale(dpr, dpr);

    // Pre-allocated projection scratch array (zero GC pressure per frame)
    const proj = SKILL_BASE_POINTS.map(() => ({ sx: 0, sy: 0, z: 0, scale: 1, opacity: 1 }));

    let isVisible = true;
    let rafId = 0;
    let lastTime = 0;

    const renderFrame = () => {
      const { x: rx, y: ry } = rotRef.current;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const radius = 148;
      const activeName = activeSkillNameRef.current;

      for (let i = 0; i < SKILL_BASE_POINTS.length; i++) {
        const p = SKILL_BASE_POINTS[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const perspective = 460 / (460 - z2 * radius);

        const item = proj[i];
        item.sx = 210 + x1 * radius * perspective;
        item.sy = 200 + y2 * radius * perspective;
        item.z = z2;
        item.scale = Math.max(0.72, Math.min(1.16, 0.85 + (z2 + 1) * 0.16));
        item.opacity = Math.max(0.38, Math.min(1, 0.55 + (z2 + 1) * 0.28));

        const el = nodeRefs.current[i];
        if (el) {
          const isActive = p.skill.name === activeName;
          el.style.transform = `translate3d(${item.sx.toFixed(1)}px, ${item.sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${item.scale.toFixed(3)})`;
          el.style.opacity = isActive ? '1' : item.opacity.toFixed(3);
          const nextZ = Math.round((z2 + 2) * 10);
          if (lastZRefs.current[i] !== nextZ) {
            lastZRefs.current[i] = nextZ;
            el.style.zIndex = String(nextZ);
          }
        }
      }

      if (ctx) {
        ctx.clearRect(0, 0, logicalW, logicalH);
        const maxDist = 145;
        for (let i = 0; i < proj.length; i++) {
          const a = proj[i];
          const aHighlighted = SKILL_BASE_POINTS[i].skill.name === activeName;
          for (let j = i + 1; j < proj.length; j++) {
            const b = proj[j];
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const distSq = dx * dx + dy * dy;
            if (distSq > maxDist * maxDist) continue;

            const dist = Math.sqrt(distSq);
            const fade = Math.min(1, (maxDist - dist) / 35);
            const isHighlighted = aHighlighted || SKILL_BASE_POINTS[j].skill.name === activeName;

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = isHighlighted
              ? `rgba(34, 211, 238, ${(0.5 * fade).toFixed(3)})`
              : `rgba(71, 85, 105, ${(0.22 * fade).toFixed(3)})`;
            ctx.lineWidth = isHighlighted ? 1.2 : 0.8;
            ctx.stroke();
          }
        }
      }
    };

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      if (!dragRef.current.active) {
        const decay = Math.exp(-5 * dt);
        rotRef.current.vx *= decay;
        rotRef.current.vy *= decay;
        rotRef.current.x = Math.max(-1.1, Math.min(1.1, rotRef.current.x + rotRef.current.vx));
        rotRef.current.y += (reducedMotion ? 0 : 0.23 * dt) + rotRef.current.vy;
      }

      renderFrame();

      const hasMomentum =
        dragRef.current.active ||
        Math.abs(rotRef.current.vx) > 0.0002 ||
        Math.abs(rotRef.current.vy) > 0.0002;

      if (!reducedMotion || hasMomentum) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      renderFrame();
      if (!rafId && isVisible && !document.hidden) {
        if (!reducedMotion || dragRef.current.active) {
          lastTime = 0;
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    };

    // Expose re-render trigger for drag & skill selection under reduced motion
    stage.__triggerOrbitFrame = () => {
      renderFrame();
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            },
            { rootMargin: '120px' }
          )
        : null;
    if (io) io.observe(stage);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    startLoop();

    return () => {
      stopLoop();
      delete stage.__triggerOrbitFrame;
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  // Redraw canvas highlight immediately if activeSkill changes under reduced motion
  useEffect(() => {
    stageRef.current?.__triggerOrbitFrame?.();
  }, [activeSkill]);

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY
    };
    rotRef.current.vx = 0;
    rotRef.current.vy = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stageRef.current?.__triggerOrbitFrame?.();
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.vx = dy * 0.008;
    rotRef.current.vy = dx * 0.008;
    rotRef.current.x = Math.max(-1.1, Math.min(1.1, rotRef.current.x + rotRef.current.vx));
    rotRef.current.y += rotRef.current.vy;
    stageRef.current?.__triggerOrbitFrame?.();
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Interactive 3D Orbital Sphere */}
      <div className="lg:col-span-7">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-cursor="pointer"
          className="relative w-full h-[380px] sm:h-[420px] rounded-2xl bg-[#090E18]/90 border border-cyan-400/20 overflow-hidden cursor-grab active:cursor-grabbing flex items-center justify-center select-none touch-none"
        >
          <div className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] tracking-widest text-slate-400 uppercase">
            DRAG TO ORBIT // HOVER OR CLICK NODE
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-cyan-400/80 uppercase">
            NODES_ACTIVE: 12
          </div>

          <div className="relative w-[420px] h-[400px] max-w-full scale-[0.82] sm:scale-100">
            {/* Connecting Neural Web Canvas (zero SVG DOM churn) */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Projected 3D Skill Nodes (positioned purely via GPU translate3d + scale) */}
            {SKILL_BASE_POINTS.map((item, idx) => {
              const isActive = activeSkill.name === item.skill.name;
              return (
                <button
                  key={item.skill.name}
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => {
                    setActiveSkill(item.skill);
                    playBlip?.(560, 0.04);
                  }}
                  onClick={() => {
                    setActiveSkill(item.skill);
                    playBlip?.(680, 0.06);
                  }}
                  className={`absolute top-0 left-0 px-3 py-1.5 rounded-full font-mono text-xs whitespace-nowrap transition-colors duration-150 border ${
                    isActive
                      ? 'bg-cyan-500/25 border-cyan-300 text-white shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                      : item.skill.accent === 'cyan'
                      ? 'bg-[#0B1220]/95 border-cyan-400/35 text-cyan-200 hover:border-cyan-300'
                      : 'bg-[#0B1220]/95 border-violet-400/35 text-violet-200 hover:border-violet-300'
                  }`}
                >
                  {item.skill.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Glassmorphic Skill Inspector Panel + Accessible Pill Selector */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl bg-[#090E18]/90 border border-cyan-400/30 p-6 sm:p-7 shadow-[0_0_40px_rgba(34,211,238,0.08)]">
          <div className="flex items-center justify-between mb-4">
            <span className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-400/30 font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
              {activeSkill.category}
            </span>
            <span className="font-mono text-[10px] text-slate-400">NODE_INSPECTOR</span>
          </div>

          <h3 className="font-space text-2xl sm:text-3xl font-bold text-white mb-3">
            {activeSkill.name}
          </h3>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {activeSkill.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SKILLS_DATA.map((skill) => {
            const selected = activeSkill.name === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => {
                  setActiveSkill(skill);
                  playBlip?.(620, 0.05);
                }}
                className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors border ${
                  selected
                    ? 'bg-cyan-400/20 border-cyan-300 text-white shadow-[0_0_14px_rgba(34,211,238,0.3)]'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {skill.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
});

// ============================================================================
// FLAGSHIP PROJECT ARCHITECTURAL PIPELINE & REF-DRIVEN 3D TILT SHOWCASE
// ============================================================================

const ResearchPilotDiagram = memo(function ResearchPilotDiagram() {
  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[340px] rounded-xl bg-[#06090F] border border-cyan-400/25 p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.12)_0%,rgba(168,85,247,0.07)_50%,transparent_78%)]" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-slate-400 uppercase pb-3 border-b border-white/10">
        <span>PIPELINE // AGENTIC RAG</span>
        <span className="text-cyan-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          HYBRID RETRIEVAL
        </span>
      </div>

      {/* 3-Stage Architecture Pipeline */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-center my-6">
        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-[#0B1220] border border-cyan-400/25 text-center">
            <div className="font-mono text-[11px] font-semibold text-cyan-300">BM25</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">SPARSE LEXICAL</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0B1220] border border-violet-400/25 text-center">
            <div className="font-mono text-[11px] font-semibold text-violet-300">EMBEDDINGS</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">DENSE VECTOR</div>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-400/50 text-center shadow-[0_0_24px_rgba(34,211,238,0.14)]">
          <Workflow className="w-5 h-5 text-cyan-300 mx-auto mb-1.5" />
          <div className="font-mono text-xs text-white font-bold tracking-wider">RRF FUSION</div>
          <div className="font-mono text-[9px] text-cyan-200/80 mt-1">RECIPROCAL RANKING</div>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-[#0B1220] border border-violet-400/35 text-center">
            <Bot className="w-3.5 h-3.5 text-violet-300 mx-auto mb-1" />
            <div className="font-mono text-[11px] font-semibold text-violet-200">TOOL CALLING</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">LANGGRAPH AGENT</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0B1220] border border-cyan-400/35 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300 mx-auto mb-1" />
            <div className="font-mono text-[11px] font-semibold text-cyan-200">CITATION EVAL</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">GROUNDED OUTPUT</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-2.5">
        <div className="h-[1px] w-full bg-gradient-to-r from-cyan-400/60 via-violet-500/60 to-cyan-400/60" />
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase">
          <span>QUERY → RETRIEVE → FUSE → VERIFY</span>
          <span className="text-violet-300">VERIFIED_CITATIONS</span>
        </div>
      </div>
    </div>
  );
});

const NovaFlowDiagram = memo(function NovaFlowDiagram() {
  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[340px] rounded-xl bg-[#06090F] border border-violet-400/25 p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(168,85,247,0.12)_0%,rgba(34,211,238,0.07)_50%,transparent_78%)]" />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-slate-400 uppercase pb-3 border-b border-white/10">
        <span>PIPELINE // SAAS ANALYTICS DW</span>
        <span className="text-violet-300 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
          POSTGRESQL 16
        </span>
      </div>

      {/* 3-Stage Architecture Pipeline */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-center my-6">
        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-[#0B1220] border border-cyan-400/25 text-center">
            <div className="font-mono text-[11px] font-semibold text-cyan-300">RAW LOGS</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">BILLING · USAGE · A/B</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0B1220] border border-violet-400/25 text-center">
            <div className="font-mono text-[11px] font-semibold text-violet-300">ETL &amp; AUDIT</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">CLEAN · QUARANTINE</div>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-400/50 text-center shadow-[0_0_24px_rgba(168,85,247,0.16)]">
          <Database className="w-5 h-5 text-violet-300 mx-auto mb-1.5" />
          <div className="font-mono text-xs text-white font-bold tracking-wider">STAR SCHEMA</div>
          <div className="font-mono text-[9px] text-violet-200/80 mt-1">6 SQL ANALYTICS</div>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-lg bg-[#0B1220] border border-violet-400/35 text-center">
            <FlaskConical className="w-3.5 h-3.5 text-violet-300 mx-auto mb-1" />
            <div className="font-mono text-[11px] font-semibold text-violet-200">STATS ENGINE</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">SRM · Z-TEST · LTV</div>
          </div>
          <div className="p-3 rounded-lg bg-[#0B1220] border border-cyan-400/35 text-center">
            <BarChart3 className="w-3.5 h-3.5 text-cyan-300 mx-auto mb-1" />
            <div className="font-mono text-[11px] font-semibold text-cyan-200">EXECUTIVE BI</div>
            <div className="font-mono text-[9px] text-slate-400 mt-0.5">6-TAB DASHBOARD</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-2.5">
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-400/60 via-cyan-400/60 to-violet-400/60" />
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 uppercase">
          <span>INGEST → MODEL → TEST → VISUALIZE</span>
          <span className="text-cyan-300">LIVE_BI_DASHBOARD</span>
        </div>
      </div>
    </div>
  );
});

const FlagshipProjectCard = memo(function FlagshipProjectCard({ project, playBlip }) {
  const cardRef = useRef(null);
  const tiltRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, rafId: 0, lastTime: 0, rect: null });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const state = tiltRef.current;
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, []);

  const schedule = useCallback(() => {
    const state = tiltRef.current;
    if (state.rafId) return;

    const tick = (now) => {
      const el = cardRef.current;
      if (!el) {
        state.rafId = 0;
        return;
      }
      const dt = state.lastTime ? Math.min((now - state.lastTime) / 1000, 0.05) : 1 / 60;
      state.lastTime = now;

      const ease = 1 - Math.exp(-12 * dt);
      state.cx += (state.tx - state.cx) * ease;
      state.cy += (state.ty - state.cy) * ease;

      if (Math.abs(state.tx - state.cx) < 0.02 && Math.abs(state.ty - state.cy) < 0.02) {
        state.cx = state.tx;
        state.cy = state.ty;
        el.style.transform =
          state.cx === 0 && state.cy === 0
            ? ''
            : `perspective(1200px) rotateX(${state.cy.toFixed(2)}deg) rotateY(${state.cx.toFixed(2)}deg)`;
        state.rafId = 0;
        state.lastTime = 0;
        return;
      }

      el.style.transform = `perspective(1200px) rotateX(${state.cy.toFixed(2)}deg) rotateY(${state.cx.toFixed(2)}deg)`;
      state.rafId = requestAnimationFrame(tick);
    };

    state.lastTime = 0;
    state.rafId = requestAnimationFrame(tick);
  }, []);

  const onEnter = () => {
    if (reducedMotion || !cardRef.current) return;
    tiltRef.current.rect = cardRef.current.getBoundingClientRect();
  };

  const onMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = tiltRef.current.rect || cardRef.current.getBoundingClientRect();
    tiltRef.current.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 3.5;
    tiltRef.current.ty = ((e.clientY - rect.top) / rect.height - 0.5) * -3.5;
    schedule();
  };

  const onLeave = () => {
    tiltRef.current.rect = null;
    tiltRef.current.tx = 0;
    tiltRef.current.ty = 0;
    schedule();
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative rounded-2xl bg-[#090E18]/95 border border-cyan-400/25 hover:border-cyan-400/55 p-6 sm:p-8 lg:p-10 transition-colors duration-200 shadow-[0_0_50px_rgba(34,211,238,0.06)] overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex">
          {project.id === 'novaflow' ? <NovaFlowDiagram /> : <ResearchPilotDiagram />}
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-xs text-cyan-400">[{project.index}]</span>
              <span className="px-2.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/40 font-mono text-[10px] tracking-widest text-violet-300 uppercase">
                {project.badge}
              </span>
              <span className="font-mono text-xs tracking-widest text-slate-400 uppercase">
                {project.subtitle}
              </span>
            </div>

            <h3 className="font-space text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              {project.title}
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase mb-3">
              KEY CAPABILITIES
            </div>
            <ul className="space-y-2.5 mb-7">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <span className="text-cyan-400 font-mono mt-0.5">&gt;</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 pt-6 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip?.(700, 0.06)}
                title={`View ${project.title} on GitHub`}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[#F5B727] hover:bg-[#fbca4d] text-[#06090F] font-space text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_0_24px_rgba(245,183,39,0.3)] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>VIEW ON GITHUB</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playBlip?.(740, 0.06)}
                  title={`Open ${project.title} live dashboard`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-cyan-400/45 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 font-space text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LIVE DASHBOARD</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// ============================================================================
// LIVE GITHUB ACTIVITY SECTION (HONEST FALLBACK, NEVER FABRICATED STATS)
// ============================================================================

const GitHubActivitySection = memo(function GitHubActivitySection({ playBlip }) {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch('https://api.github.com/users/ojas-codes/repos?sort=updated&per_page=6', {
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API unavailable');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
          setStatus('ready');
        } else {
          setStatus('fallback');
        }
      })
      .catch(() => {
        if (active) setStatus('fallback');
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section
      id="github"
      className="relative py-24 sm:py-28 px-4 sm:px-8 border-t border-white/10 [contain:layout_style]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase block mb-3">
              [ 05 // OPEN_SOURCE_ACTIVITY ]
            </span>
            <h2 className="font-space text-3xl sm:text-5xl font-bold text-white tracking-tight">
              GitHub Activity.
            </h2>
          </div>

          <a
            href="https://github.com/ojas-codes"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playBlip?.(680, 0.06)}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/45 font-mono text-xs tracking-wider text-cyan-200 uppercase transition-colors self-start sm:self-auto"
          >
            <Github className="w-4 h-4 text-cyan-300" />
            <span>@ojas-codes</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Live Contribution Graph Card */}
        <div className="rounded-2xl bg-[#090E18]/90 border border-white/10 p-5 sm:p-7 mb-8 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs text-slate-300 uppercase tracking-wider">
              CONTRIBUTION_GRAPH // LIVE FEED
            </span>
            <span className="font-mono text-[10px] text-cyan-400 uppercase">
              github.com/ojas-codes
            </span>
          </div>

          {!chartFailed ? (
            <div className="w-full overflow-x-auto pb-1">
              <img
                src="https://ghchart.rshah.org/22d3ee/ojas-codes"
                alt="Ojas Malhotra GitHub contribution graph"
                loading="lazy"
                decoding="async"
                onError={() => setChartFailed(true)}
                className="min-w-[640px] w-full h-auto opacity-90 invert hue-rotate-180 brightness-95 contrast-125"
              />
            </div>
          ) : (
            <div className="py-8 text-center border border-dashed border-white/15 rounded-xl">
              <p className="text-slate-400 text-sm mb-3">
                Live contribution graph is currently unavailable in this browser environment.
              </p>
              <a
                href="https://github.com/ojas-codes"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-cyan-300 hover:underline"
              >
                View live contributions directly on GitHub →
              </a>
            </div>
          )}
        </div>

        {/* Repository Highlights */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-36 rounded-xl bg-[#090E18]/70 border border-white/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {status === 'ready' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip?.(620, 0.05)}
                className="group rounded-xl bg-[#090E18]/90 border border-white/10 hover:border-cyan-400/45 p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-space font-semibold text-white group-hover:text-cyan-300 transition-colors truncate">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 shrink-0" />
                  </div>
                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>{repo.language || 'Code'}</span>
                  <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </a>
            ))}
          </div>
        )}

        {status === 'fallback' && (
          <div className="rounded-xl bg-[#090E18]/90 border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-space text-lg font-semibold text-white mb-1">
                Explore Public Repositories on GitHub
              </h3>
              <p className="text-slate-400 text-sm">
                Live repository metadata is rate-limited or blocked in this preview. Visit the GitHub profile directly to browse source code and commit history.
              </p>
            </div>
            <a
              href="https://github.com/ojas-codes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-white font-mono text-xs uppercase shrink-0 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Open GitHub</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
});

// ============================================================================
// STICKY HUD NAVIGATION BAR (ISOLATED INTERSECTION-OBSERVER SCROLL SPY)
// ============================================================================

const Navbar = memo(function Navbar({ sfxEnabled, toggleSfx, onNavigate }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#06090F]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-space font-bold text-sm sm:text-base tracking-wider text-white flex items-center gap-1.5"
        >
          <span className="text-cyan-400">OM</span>
          <span className="text-slate-500">//</span>
          <span>OJAS MALHOTRA</span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className={`font-mono text-xs tracking-widest transition-colors ${
                activeSection === link.id
                  ? 'text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleSfx}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[11px] transition-colors ${
              sfxEnabled
                ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                : 'bg-white/[0.03] border-white/15 text-slate-400 hover:text-white'
            }`}
          >
            {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
          </button>

          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-400/30 bg-cyan-500/[0.06] font-mono text-[10px] tracking-widest text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>[ SYSTEM: ONLINE // HOLO_LINKED ]</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          className="lg:hidden p-2 rounded-md border border-white/15 text-slate-200"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Full-Width Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#06090F]/95 border-b border-white/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="text-left font-mono text-sm tracking-widest text-slate-200 hover:text-cyan-300 py-1.5"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={toggleSfx}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/15 font-mono text-xs text-slate-300"
            >
              {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{sfxEnabled ? 'SFX ON' : 'SFX OFF'}</span>
            </button>
            <a
              href="https://github.com/ojas-codes"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
});

// ============================================================================
// CONTACT MODAL (NO ALERT / CONFIRM)
// ============================================================================

function ContactModal({ open, onClose, playBlip }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    playBlip?.(760, 0.08, 'triangle');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setForm({ name: '', email: '', message: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#090E18] border border-cyan-400/35 p-6 sm:p-8 shadow-[0_0_60px_rgba(34,211,238,0.18)]">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="font-space text-2xl font-bold text-white mb-2">Transmission Logged</h3>
            <p className="text-slate-300 text-sm mb-6">
              Thanks, {form.name || 'there'}. Your message has been captured in this preview session. You can also reach me directly at{' '}
              <a
                href="mailto:malhotraojas123@gmail.com"
                className="text-cyan-300 hover:underline"
              >
                malhotraojas123@gmail.com
              </a>{' '}
              or connect via LinkedIn and GitHub.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2.5 rounded-md bg-[#F5B727] text-[#06090F] font-space text-xs font-bold uppercase tracking-wider"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <>
            <span className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase">
              DIRECT_CHANNEL // INIT
            </span>
            <h3 className="font-space text-2xl font-bold text-white mt-1 mb-5">
              Start a Conversation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#06090F] border border-white/15 focus:border-cyan-400 outline-none text-sm text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#06090F] border border-white/15 focus:border-cyan-400 outline-none text-sm text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400 uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your AI project or idea..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#06090F] border border-white/15 focus:border-cyan-400 outline-none text-sm text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#F5B727] hover:bg-[#fbca4d] text-[#06090F] font-space text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const threeModule = useThreeModule();
  const { enabled: sfxEnabled, toggle: toggleSfx, playBlip } = useSynthSfx();
  const [loading, setLoading] = useState(() => !getInitialReducedMotion());
  const [contactOpen, setContactOpen] = useState(false);
  const heroRef = useRef(null);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Pause decorative hero CSS animations when scrolled past hero (zero React re-renders)
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        heroEl.dataset.offscreen = entry.isIntersecting ? 'false' : 'true';
      },
      { rootMargin: '120px' }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (id) => {
      playBlip(640, 0.05);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: getInitialReducedMotion() ? 'auto' : 'smooth' });
    },
    [playBlip]
  );

  return (
    <div className="min-h-screen bg-[#06090F] text-slate-200 selection:bg-cyan-400/30 selection:text-white relative overflow-x-hidden">
      <CustomCursor />
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Subtle Ambient Grain Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1] grain-overlay opacity-40" />

      {/* ==================================================================== */}
      {/* STICKY HUD NAVIGATION BAR                                            */}
      {/* ==================================================================== */}
      <Navbar
        sfxEnabled={sfxEnabled}
        toggleSfx={toggleSfx}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        {/* ==================================================================== */}
        {/* SECTION 1: HERO — IMMERSIVE 3D + HOLOGRAPHIC PORTRAIT                */}
        {/* ==================================================================== */}
        <section
          ref={heroRef}
          id="hero"
          data-offscreen="false"
          className="relative min-h-screen pt-24 pb-12 px-4 sm:px-8 blueprint-grid flex flex-col justify-between overflow-hidden [contain:layout_style]"
        >
          {/* Ambient Cyan & Violet Volumetric Backlights (pure radial gradients — zero GPU blur pass) */}
          <div className="pointer-events-none absolute top-[10%] left-[20%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,rgba(6,182,212,0.03)_42%,transparent_70%)]" />
          <div className="pointer-events-none absolute bottom-[10%] right-[12%] w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.12)_0%,rgba(124,58,237,0.03)_42%,transparent_70%)]" />

          {/* Corner Viewfinder HUD Brackets */}
          <div className="pointer-events-none hidden sm:block absolute top-20 left-6 w-6 h-6 border-t-2 border-l-2 border-cyan-400/40" />
          <div className="pointer-events-none hidden sm:block absolute top-20 right-6 w-6 h-6 border-t-2 border-r-2 border-cyan-400/40" />
          <div className="pointer-events-none hidden sm:block absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-cyan-400/40" />
          <div className="pointer-events-none hidden sm:block absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-cyan-400/40" />

          {/* Center-Midground Three.js Metallic Neural Sphere */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center lg:translate-x-[-4%] opacity-75 lg:opacity-90">
            <div className="w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[540px] lg:h-[540px]">
              <HeroNeuralSphereCanvas THREE={threeModule} />
            </div>
          </div>

          <div className="relative z-20 max-w-7xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-6">
            {/* Left Column: Editorial Display Typography & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded bg-[#090E18]/90 border border-white/15 font-mono text-[11px] tracking-wider text-slate-300">
                <span className="text-cyan-400">[ 2023 // 2027 ]</span>
                <span className="text-slate-500">•</span>
                <span>BENNETT UNIVERSITY • COMPUTER SCIENCE ENGINEERING</span>
              </div>

              <h1 className="font-space font-bold text-4xl sm:text-5xl xl:text-6xl leading-[1.04] tracking-tight text-white">
                BUILDING INTELLIGENCE.
                <br />
                ENGINEERING THE FUTURE.
              </h1>

              <div className="space-y-3 pt-1">
                <div className="font-space font-bold text-xl sm:text-2xl tracking-wide text-slate-100">
                  OJAS MALHOTRA
                </div>
                <div className="inline-block px-3 py-1 rounded bg-violet-500/10 border border-violet-400/40 font-mono text-xs tracking-wider text-cyan-200">
                  [ AI ENGINEER | GENAI DEVELOPER | COMPUTER SCIENCE STUDENT ]
                </div>
              </div>

              <p className="max-w-xl text-slate-300 text-base sm:text-lg leading-relaxed">
                I build intelligent systems, AI-powered applications, and experiences that turn complex ideas into reality.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#F5B727] hover:bg-[#fbca4d] text-[#06090F] font-space text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_0_28px_rgba(245,183,39,0.35)] transition-colors"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/60 text-cyan-100 font-space text-xs sm:text-sm font-bold uppercase tracking-wider shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-colors"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="w-4 h-4 text-cyan-300" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Column: Interactive Holographic Portrait Projection */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HolographicPortrait playBlip={playBlip} />
            </div>
          </div>

          {/* Bottom Minimal Scroll Indicator & HUD Telemetry */}
          <div className="relative z-20 max-w-7xl mx-auto w-full pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-slate-400">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <span>[ SCROLL TO EXPLORE ↓ ]</span>
            </button>
            <div className="tracking-widest uppercase">
              CORES: 12 // NEURAL_MESH: ACTIVE // STATUS: READY
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* SECTION 2: ABOUT ME — EDITORIAL + 3D INTERACTIVE LATTICE             */}
        {/* ==================================================================== */}
        <section
          id="about"
          className="relative py-24 sm:py-28 px-4 sm:px-8 border-t border-white/10 [contain:layout_style]"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase block mb-3">
                  [ 01 // PROFILE_DOSSIER ]
                </span>
                <h2 className="font-space text-3xl sm:text-5xl font-bold text-white tracking-tight">
                  Beyond the Code.
                </h2>
              </div>

              <p className="text-slate-300 text-lg sm:text-xl leading-relaxed font-light">
                I&apos;m a Computer Science Engineering student passionate about Artificial Intelligence, Generative AI, and building intelligent applications. I enjoy exploring how AI agents, RAG systems, and modern technologies can solve real-world problems.
              </p>

              {/* Structured Education Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-xl bg-[#090E18]/80 border border-white/10">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-cyan-400 uppercase mb-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>DEGREE</span>
                  </div>
                  <div className="font-space font-semibold text-white">
                    B.Tech Computer Science Engineering
                  </div>
                  <div className="text-sm text-slate-400 mt-0.5">Bennett University</div>
                </div>

                <div className="p-4 rounded-xl bg-[#090E18]/80 border border-white/10">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-violet-400 uppercase mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>TIMELINE & LOCATION</span>
                  </div>
                  <div className="font-space font-semibold text-white">2023–2027</div>
                  <div className="text-sm text-slate-400 mt-0.5">Greater Noida, India</div>
                </div>
              </div>
            </div>

            {/* Interactive 3D Geometric Lattice with Self-Contained Live Telemetry */}
            <div className="lg:col-span-5">
              <AboutSculptureCard THREE={threeModule} />
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* SECTION 3: TECH STACK — INTERACTIVE 3D SKILLS                        */}
        {/* ==================================================================== */}
        <section
          id="skills"
          className="relative py-24 sm:py-28 px-4 sm:px-8 bg-[#070B13] border-t border-white/10 [contain:layout_style]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase block mb-3">
                [ 02 // TECHNICAL_CONSTELLATION ]
              </span>
              <h2 className="font-space text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Tech Stack.
              </h2>
            </div>

            <SkillsConstellation3D playBlip={playBlip} />
          </div>
        </section>

        {/* ==================================================================== */}
        {/* SECTION 4: FEATURED PROJECTS (FLAGSHIP SHOWCASES)                    */}
        {/* ==================================================================== */}
        <section
          id="projects"
          className="relative py-24 sm:py-28 px-4 sm:px-8 border-t border-white/10 [contain:layout_style]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <span className="font-mono text-xs text-violet-400 tracking-widest uppercase block mb-3">
                [ 03 // FEATURED_SYSTEMS ]
              </span>
              <h2 className="font-space text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Featured Projects.
              </h2>
            </div>

            <div className="space-y-8">
              {PROJECTS_DATA.map((project) => (
                <FlagshipProjectCard key={project.id} project={project} playBlip={playBlip} />
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* SECTION 5: EXPERIENCE TIMELINE (EXACT ENTRIES ONLY)                  */}
        {/* ==================================================================== */}
        <section
          id="experience"
          className="relative py-24 sm:py-28 px-4 sm:px-8 bg-[#070B13] border-t border-white/10 [contain:layout_style]"
        >
          <div className="max-w-4xl mx-auto">
            <div className="mb-14">
              <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase block mb-3">
                [ 04 // EXPERIENCE_LOG ]
              </span>
              <h2 className="font-space text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Experience.
              </h2>
            </div>

            <div className="relative pl-8 sm:pl-10 space-y-8">
              <div className="absolute left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent" />

              {EXPERIENCE_DATA.map((item) => (
                <div
                  key={item.id}
                  className="relative rounded-2xl bg-[#090E18]/90 border border-white/10 hover:border-cyan-400/40 p-6 sm:p-7 transition-colors"
                >
                  <div className="absolute -left-[27px] sm:-left-[35px] top-8 w-3.5 h-3.5 rounded-full bg-[#06090F] border-2 border-cyan-400 shadow-[0_0_12px_#22D3EE]" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-space text-xl sm:text-2xl font-bold text-white">
                        {item.role} — <span className="text-cyan-300">{item.organization}</span>
                      </h3>
                      <div className="flex items-center gap-2 mt-2 font-mono text-xs text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-violet-400" />
                        <span>{item.meta}</span>
                      </div>
                    </div>

                    <span className="self-start sm:self-center px-3 py-1 rounded bg-white/[0.04] border border-white/10 font-mono text-xs text-cyan-300">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* SECTION 6: GITHUB ACTIVITY                                           */}
        {/* ==================================================================== */}
        <GitHubActivitySection playBlip={playBlip} />

        {/* ==================================================================== */}
        {/* SECTION 7: CONTACT — 3D WAVE FINALE                                  */}
        {/* ==================================================================== */}
        <section
          id="contact"
          className="relative py-28 sm:py-36 px-4 sm:px-8 border-t border-white/10 overflow-hidden [contain:layout_style]"
        >
          <ContactWaveCanvas THREE={threeModule} />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase block mb-4">
              [ 06 // INITIATE_CONTACT ]
            </span>
            <h2 className="font-space text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-8">
              Have an idea? Let&apos;s build something intelligent.
            </h2>

            <div className="flex justify-center mb-12">
              <MagneticButton
                onClick={() => {
                  playBlip(720, 0.07, 'triangle');
                  setContactOpen(true);
                }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-md bg-[#F5B727] hover:bg-[#fbca4d] text-[#06090F] font-space text-sm font-bold uppercase tracking-wider shadow-[0_0_36px_rgba(245,183,39,0.35)] transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <a
                href="mailto:malhotraojas123@gmail.com"
                onClick={() => playBlip(660, 0.05)}
                className="p-4 rounded-xl bg-[#090E18]/90 border border-cyan-400/35 hover:border-cyan-300 text-left transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-cyan-400 uppercase mb-1">
                  <span className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL</span>
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </div>
                <div className="font-mono text-xs text-white truncate">
                  malhotraojas123@gmail.com
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/ojas-malhotra-05b0b5287/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip(660, 0.05)}
                className="p-4 rounded-xl bg-[#090E18]/90 border border-violet-400/35 hover:border-violet-300 text-left transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-violet-400 uppercase mb-1">
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LINKEDIN</span>
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </div>
                <div className="font-mono text-xs text-white truncate">
                  linkedin.com/in/ojas-malhotra-05b0b5287
                </div>
              </a>

              <a
                href="https://github.com/ojas-codes"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playBlip(660, 0.05)}
                className="p-4 rounded-xl bg-[#090E18]/90 border border-cyan-400/35 hover:border-cyan-300 text-left transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-cyan-400 uppercase mb-1">
                  <span className="flex items-center gap-2">
                    <Github className="w-3.5 h-3.5" />
                    <span>GITHUB</span>
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </div>
                <div className="font-mono text-xs text-white truncate">
                  github.com/ojas-codes
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ==================================================================== */}
      {/* MINIMAL FOOTER                                                       */}
      {/* ==================================================================== */}
      <footer className="relative z-10 border-t border-white/10 bg-[#05070C] py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-slate-400">
            © {new Date().getFullYear()} OJAS MALHOTRA // AI ENGINEER &amp; GENAI DEVELOPER
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-white/15 hover:border-cyan-400/50 font-mono text-[11px] text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </footer>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        playBlip={playBlip}
      />
    </div>
  );
}
