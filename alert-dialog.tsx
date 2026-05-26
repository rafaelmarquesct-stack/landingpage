@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap");
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-display: 'Space Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius: 0.75rem;
  --background: oklch(0.98 0.002 200);
  --foreground: oklch(0.09 0.01 200);
  --card: oklch(0.99 0.001 200);
  --card-foreground: oklch(0.09 0.01 200);
  --popover: oklch(0.99 0.001 200);
  --popover-foreground: oklch(0.09 0.01 200);
  --primary: oklch(0.55 0.22 220);
  --primary-foreground: oklch(0.99 0.001 220);
  --secondary: oklch(0.94 0.01 200);
  --secondary-foreground: oklch(0.15 0.01 200);
  --muted: oklch(0.95 0.005 200);
  --muted-foreground: oklch(0.45 0.01 200);
  --accent: oklch(0.60 0.20 270);
  --accent-foreground: oklch(0.99 0.001 270);
  --destructive: oklch(0.55 0.22 10);
  --destructive-foreground: oklch(0.99 0.001 10);
  --border: oklch(0.88 0.005 200);
  --input: oklch(0.88 0.005 200);
  --ring: oklch(0.55 0.22 220);
  --chart-1: oklch(0.60 0.20 200);
  --chart-2: oklch(0.65 0.18 270);
  --chart-3: oklch(0.58 0.19 150);
  --chart-4: oklch(0.62 0.21 45);
  --chart-5: oklch(0.57 0.20 320);
  --sidebar: oklch(0.97 0.002 200);
  --sidebar-foreground: oklch(0.12 0.01 200);
  --sidebar-primary: oklch(0.55 0.22 220);
  --sidebar-primary-foreground: oklch(0.99 0.001 220);
  --sidebar-accent: oklch(0.60 0.20 270);
  --sidebar-accent-foreground: oklch(0.99 0.001 270);
  --sidebar-border: oklch(0.88 0.005 200);
  --sidebar-ring: oklch(0.55 0.22 220);

  /* Neural custom colors */
  --neural-blue: #00D4FF;
  --neural-purple: #A855F7;
  --neural-dark: #050508;
  --neural-glow-blue: rgba(0, 212, 255, 0.3);
  --neural-glow-purple: rgba(168, 85, 247, 0.3);
}

.dark {
  --background: oklch(0.03 0.005 240);
  --foreground: oklch(0.96 0.002 200);
  --card: oklch(0.08 0.01 240);
  --card-foreground: oklch(0.96 0.002 200);
  --popover: oklch(0.08 0.01 240);
  --popover-foreground: oklch(0.96 0.002 200);
  --primary: oklch(0.65 0.25 200);
  --primary-foreground: oklch(0.03 0.005 200);
  --secondary: oklch(0.12 0.02 240);
  --secondary-foreground: oklch(0.88 0.005 200);
  --muted: oklch(0.10 0.015 240);
  --muted-foreground: oklch(0.60 0.01 200);
  --accent: oklch(0.68 0.24 270);
  --accent-foreground: oklch(0.03 0.005 270);
  --destructive: oklch(0.58 0.24 10);
  --destructive-foreground: oklch(0.96 0.002 10);
  --border: oklch(0.18 0.02 240);
  --input: oklch(0.18 0.02 240);
  --ring: oklch(0.65 0.25 200);
  --chart-1: oklch(0.65 0.24 200);
  --chart-2: oklch(0.68 0.24 270);
  --chart-3: oklch(0.62 0.22 150);
  --chart-4: oklch(0.66 0.23 45);
  --chart-5: oklch(0.64 0.23 320);
  --sidebar: oklch(0.05 0.008 240);
  --sidebar-foreground: oklch(0.92 0.005 200);
  --sidebar-primary: oklch(0.65 0.25 200);
  --sidebar-primary-foreground: oklch(0.03 0.005 200);
  --sidebar-accent: oklch(0.68 0.24 270);
  --sidebar-accent-foreground: oklch(0.03 0.005 270);
  --sidebar-border: oklch(0.18 0.02 240);
  --sidebar-ring: oklch(0.65 0.25 200);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  --radius-lg: var(--radius);
  --radius-md: calc(var(--radius) - 2px);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-xl: calc(var(--radius) + 4px);
}

@layer base {
  * { @apply border-border outline-ring/50; }
  html {
    scroll-behavior: smooth;
    color-scheme: dark;
  }
  body {
    @apply text-foreground;
    font-family: var(--font-sans);
    background-color: #050508;
    color: oklch(0.96 0.002 200);
    overflow-x: hidden;
  }
}

/* ─── Neural Animations ─── */
@keyframes neural-pulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}
@keyframes neural-float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-12px) rotate(1deg); }
  66% { transform: translateY(-6px) rotate(-1deg); }
}
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0,212,255,0.2), 0 0 40px rgba(0,212,255,0.1); }
  50% { box-shadow: 0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(0,212,255,0.2), 0 0 120px rgba(168,85,247,0.1); }
}
@keyframes text-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes orbit {
  from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
  to { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
}
@keyframes scan-line {
  0% { transform: translateY(-100%); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}
@keyframes ripple {
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(4); opacity: 0; }
}
@keyframes particle-drift {
  0% { transform: translate(0,0) scale(1); opacity: 0.8; }
  100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
}
@keyframes consciousness-bar {
  from { width: 0%; }
  to { width: var(--target-width); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slide-in-left {
  from { opacity: 0; transform: translateX(-60px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slide-in-right {
  from { opacity: 0; transform: translateX(60px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes border-glow {
  0%, 100% { border-color: rgba(0,212,255,0.3); }
  50% { border-color: rgba(168,85,247,0.6); }
}
@keyframes loading-progress {
  0% { width: 0%; }
  100% { width: 100%; }
}

/* ─── Utility Classes ─── */
.font-display { font-family: var(--font-display); }
.font-mono-custom { font-family: var(--font-mono); }

.text-gradient-neural {
  background: linear-gradient(135deg, #00D4FF 0%, #A855F7 50%, #00D4FF 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: text-shimmer 4s linear infinite;
}
.text-gradient-white {
  background: linear-gradient(135deg, #FFFFFF 0%, rgba(255,255,255,0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.glow-blue {
  box-shadow: 0 0 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.15);
}
.glow-purple {
  box-shadow: 0 0 30px rgba(168,85,247,0.4), 0 0 60px rgba(168,85,247,0.15);
}
.glow-text-blue {
  text-shadow: 0 0 20px rgba(0,212,255,0.6), 0 0 40px rgba(0,212,255,0.3);
}
.glow-text-purple {
  text-shadow: 0 0 20px rgba(168,85,247,0.6), 0 0 40px rgba(168,85,247,0.3);
}
.glass-card {
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
}
.glass-card-hover {
  transition: all 0.4s cubic-bezier(0.23,1,0.32,1);
}
.glass-card-hover:hover {
  background: rgba(255,255,255,0.07);
  border-color: rgba(0,212,255,0.3);
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0,212,255,0.1), 0 0 0 1px rgba(0,212,255,0.15);
}
.neural-border {
  border: 1px solid transparent;
  background: linear-gradient(#050508, #050508) padding-box,
              linear-gradient(135deg, rgba(0,212,255,0.5), rgba(168,85,247,0.5)) border-box;
}
.animate-float { animation: neural-float 6s ease-in-out infinite; }
.animate-pulse-neural { animation: neural-pulse 3s ease-in-out infinite; }
.animate-glow { animation: glow-pulse 3s ease-in-out infinite; }
.animate-fade-up { animation: fade-up 0.8s cubic-bezier(0.23,1,0.32,1) forwards; }
.animate-fade-in { animation: fade-in 0.6s ease forwards; }

/* Stagger delays */
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }
.delay-500 { animation-delay: 500ms; }
.delay-600 { animation-delay: 600ms; }
.delay-700 { animation-delay: 700ms; }
.delay-800 { animation-delay: 800ms; }

/* Scroll reveal */
.reveal { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.23,1,0.32,1); }
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-left { opacity: 0; transform: translateX(-60px); transition: all 0.8s cubic-bezier(0.23,1,0.32,1); }
.reveal-left.visible { opacity: 1; transform: translateX(0); }
.reveal-right { opacity: 0; transform: translateX(60px); transition: all 0.8s cubic-bezier(0.23,1,0.32,1); }
.reveal-right.visible { opacity: 1; transform: translateX(0); }

/* Smooth scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #050508; }
::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #00D4FF, #A855F7); border-radius: 3px; }

/* Section styling */
.section-full { min-height: 100vh; position: relative; }

/* Premium button */
.btn-neural {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #00D4FF, #A855F7);
  border: none;
  border-radius: 50px;
  color: #050508;
  font-weight: 700;
  font-family: var(--font-display);
  letter-spacing: 0.03em;
  transition: all 0.3s ease;
  cursor: pointer;
}
.btn-neural::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}
.btn-neural:hover::before { opacity: 1; }
.btn-neural:hover { transform: translateY(-2px); box-shadow: 0 20px 40px rgba(0,212,255,0.4); }

.btn-ghost-neural {
  background: transparent;
  border: 1px solid rgba(0,212,255,0.4);
  border-radius: 50px;
  color: #00D4FF;
  font-weight: 600;
  font-family: var(--font-display);
  transition: all 0.3s ease;
  cursor: pointer;
}
.btn-ghost-neural:hover {
  background: rgba(0,212,255,0.1);
  border-color: rgba(0,212,255,0.8);
  box-shadow: 0 0 30px rgba(0,212,255,0.2);
}

/* Background grid */
.neural-grid {
  background-image: 
    linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* Consciousness bar */
.consciousness-bar-fill {
  background: linear-gradient(90deg, #00D4FF, #A855F7, #00D4FF);
  background-size: 200% 100%;
  animation: text-shimmer 3s linear infinite;
  transition: width 0.5s cubic-bezier(0.23,1,0.32,1);
}

/* Tooltip glass */
.brain-tooltip {
  background: rgba(5,5,8,0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0,212,255,0.3);
  border-radius: 12px;
  padding: 16px 20px;
  max-width: 280px;
  box-shadow: 0 20px 60px rgba(0,212,255,0.15), 0 0 0 1px rgba(168,85,247,0.1);
}

/* Testimonial card */
.testimonial-card {
  background: rgba(255,255,255,0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 20px;
  transition: all 0.4s ease;
}
.testimonial-card:hover {
  border-color: rgba(168,85,247,0.3);
  background: rgba(168,85,247,0.05);
  transform: translateY(-6px);
  box-shadow: 0 30px 60px rgba(168,85,247,0.1);
}

/* Loading screen */
.loading-bar {
  height: 2px;
  background: linear-gradient(90deg, transparent, #00D4FF, #A855F7, #00D4FF, transparent);
  animation: loading-progress 2.5s cubic-bezier(0.4,0,0.2,1) forwards;
}

/* Stats number */
.stat-number {
  font-family: var(--font-display);
  font-weight: 700;
  background: linear-gradient(135deg, #00D4FF, #A855F7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Neural node */
.neural-node {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00D4FF;
  box-shadow: 0 0 10px rgba(0,212,255,0.8);
  animation: neural-pulse 2s ease-in-out infinite;
}

/* ─── Responsive fine-tuning ─── */
@media (max-width: 768px) {
  .glass-card { backdrop-filter: blur(16px); }
  ::-webkit-scrollbar { display: none; }
}
