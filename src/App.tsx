import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #090d12;
    --bg-2: #0d1219;
    --bg-3: #111720;
    --surface: #141c27;
    --surface-2: #1a2435;
    --border: rgba(255,255,255,0.07);
    --border-2: rgba(255,255,255,0.12);
    --green: #22c55e;
    --green-dim: #16a34a;
    --green-glow: rgba(34,197,94,0.15);
    --green-glow-2: rgba(34,197,94,0.08);
    --cyan: #67e8f9;
    --cyan-dim: rgba(103,232,249,0.6);
    --text: #f0f4f8;
    --text-2: #8b97a8;
    --text-3: #5a6878;
    --font-display: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --radius: 12px;
    --radius-lg: 20px;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* ── NAV ── */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 0 2rem;
    height: 64px;
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(9,13,18,0.8);
    backdrop-filter: blur(20px) saturate(180%);
    border-bottom: 1px solid var(--border);
    transition: background 0.3s;
  }
  .nav-logo {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-display);
    font-weight: 700; font-size: 1.2rem; color: var(--text);
    text-decoration: none;
  }
  .logo-mark {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, var(--green), #15803d);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; font-weight: 800;
    color: #fff;
    box-shadow: 0 0 20px var(--green-glow);
  }
  .nav-links {
    display: flex; align-items: center; gap: 2rem;
    list-style: none;
  }
  .nav-links a {
    color: var(--text-2); text-decoration: none; font-size: 0.9rem;
    font-weight: 500; transition: color 0.2s;
    letter-spacing: 0.01em;
  }
  .nav-links a:hover { color: var(--text); }
  .nav-cta {
    background: var(--green); color: #fff !important;
    padding: 0.45rem 1.1rem; border-radius: 8px;
    font-weight: 600 !important; font-size: 0.875rem !important;
    transition: background 0.2s, box-shadow 0.2s !important;
  }
  .nav-cta:hover {
    background: #16a34a !important;
    box-shadow: 0 0 20px var(--green-glow) !important;
  }
  .nav-mobile-hidden { display: none; }
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .nav-mobile-hidden { display: flex; }
  }

  /* ── SECTIONS ── */
  section { width: 100%; }
  .container {
    max-width: 1200px; margin: 0 auto;
    padding: 0 2rem;
  }
  .container-wide {
    max-width: 1400px; margin: 0 auto;
    padding: 0 2rem;
  }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; overflow: hidden;
    padding: 8rem 2rem 6rem;
    text-align: center;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(34,197,94,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(34,197,94,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%);
  }
  .hero-glow {
    position: absolute;
    width: 900px; height: 600px;
    background: radial-gradient(ellipse at center, rgba(34,197,94,0.08) 0%, transparent 70%);
    top: 50%; left: 50%; transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--surface);
    border: 1px solid var(--border-2);
    border-radius: 100px;
    padding: 0.35rem 1rem;
    font-size: 0.8rem; font-weight: 500; color: var(--green);
    margin-bottom: 2rem;
    animation: fadeSlideUp 0.6s ease both;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }
  .hero-badge-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 6px var(--green);
    animation: pulse 2s infinite;
  }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }

  .hero h1 {
    font-family: var(--font-display);
    font-size: clamp(3rem, 7vw, 6.5rem);
    font-weight: 800;
    line-height: 1.0;
    letter-spacing: -0.03em;
    color: var(--text);
    max-width: 900px;
    animation: fadeSlideUp 0.7s 0.1s ease both;
  }
  .hero h1 span.accent { color: var(--green); }
  .hero-sub {
    font-size: clamp(1rem, 2vw, 1.25rem);
    color: var(--text-2); font-weight: 400;
    max-width: 560px; line-height: 1.7;
    margin-top: 1.5rem;
    animation: fadeSlideUp 0.7s 0.2s ease both;
  }
  .hero-actions {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
    gap: 1rem; margin-top: 2.5rem;
    animation: fadeSlideUp 0.7s 0.3s ease both;
  }
  .btn-primary {
    background: var(--green);
    color: #fff; font-weight: 600;
    padding: 0.8rem 1.8rem; border-radius: 10px;
    border: none; cursor: pointer; font-size: 0.95rem;
    font-family: var(--font-body);
    transition: background 0.2s, box-shadow 0.2s, transform 0.15s;
    display: flex; align-items: center; gap: 8px;
    text-decoration: none;
  }
  .btn-primary:hover {
    background: #16a34a;
    box-shadow: 0 0 30px rgba(34,197,94,0.3);
    transform: translateY(-1px);
  }
  .btn-secondary {
    background: var(--surface);
    color: var(--text); font-weight: 500;
    padding: 0.8rem 1.8rem; border-radius: 10px;
    border: 1px solid var(--border-2); cursor: pointer; font-size: 0.95rem;
    font-family: var(--font-body);
    transition: background 0.2s, border-color 0.2s, transform 0.15s;
    display: flex; align-items: center; gap: 8px;
    text-decoration: none;
  }
  .btn-secondary:hover {
    background: var(--surface-2); border-color: rgba(255,255,255,0.2);
    transform: translateY(-1px);
  }
  .hero-stats {
    display: flex; gap: 3rem; margin-top: 4rem;
    animation: fadeSlideUp 0.7s 0.4s ease both;
    flex-wrap: wrap; justify-content: center;
  }
  .hero-stat { text-align: center; }
  .hero-stat-value {
    font-family: var(--font-display); font-size: 1.8rem; font-weight: 700;
    color: var(--green);
  }
  .hero-stat-label { font-size: 0.8rem; color: var(--text-3); margin-top: 2px; letter-spacing: 0.04em; text-transform: uppercase; }

  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* ── SCROLL REVEAL ── */
  .reveal {
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1; transform: translateY(0);
  }
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
  .reveal-delay-4 { transition-delay: 0.4s; }

  /* ── SECTION LABEL ── */
  .section-label {
    font-size: 0.75rem; font-weight: 600; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--green);
    margin-bottom: 1rem;
    display: flex; align-items: center; gap: 8px;
  }
  .section-label::before {
    content: ''; display: block; width: 20px; height: 1px;
    background: var(--green);
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 3.2rem);
    font-weight: 700; line-height: 1.15;
    letter-spacing: -0.025em; color: var(--text);
  }
  .section-title span { color: var(--green); }
  .section-body {
    color: var(--text-2); font-size: 1.05rem;
    max-width: 520px; line-height: 1.75;
    margin-top: 1rem;
  }

  /* ── PROOF SECTION ── */
  .proof {
    padding: 7rem 0;
    background: var(--bg-2);
    border-top: 1px solid var(--border);
  }
  .proof-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 5rem; align-items: center;
  }
  @media (max-width: 900px) {
    .proof-inner { grid-template-columns: 1fr; gap: 3rem; }
  }
  .proof-cost-block {
    display: flex; flex-direction: column; gap: 1.5rem;
    margin-top: 2rem;
  }
  .proof-cost-row {
    display: flex; align-items: center; gap: 1rem;
    padding: 1rem 1.25rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius);
    transition: border-color 0.2s;
  }
  .proof-cost-row:hover { border-color: var(--border-2); }
  .cost-icon { font-size: 1.4rem; }
  .cost-info { flex: 1; }
  .cost-label { font-size: 0.85rem; color: var(--text-2); }
  .cost-value { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; color: var(--text); }
  .cost-badge {
    font-size: 0.75rem; font-weight: 600;
    padding: 3px 10px; border-radius: 100px;
    background: rgba(239,68,68,0.12); color: #f87171;
    border: 1px solid rgba(239,68,68,0.2);
  }
  .cost-badge.green {
    background: rgba(34,197,94,0.1); color: var(--green);
    border-color: rgba(34,197,94,0.2);
  }

  /* Dashboard Mock */
  .dashboard-mock {
    background: var(--surface);
    border: 1px solid var(--border-2);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: 0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px var(--border);
  }
  .dash-bar {
    background: var(--bg-3);
    padding: 0.75rem 1rem;
    display: flex; align-items: center; gap: 8px;
    border-bottom: 1px solid var(--border);
  }
  .dash-dot { width: 10px; height: 10px; border-radius: 50%; }
  .dash-dot-r { background: #f87171; }
  .dash-dot-y { background: #fbbf24; }
  .dash-dot-g { background: var(--green); }
  .dash-title { font-size: 0.8rem; color: var(--text-3); margin-left: 6px; letter-spacing: 0.02em; }
  .dash-body { padding: 1.25rem; }
  .dash-kpis {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem;
    margin-bottom: 1.25rem;
  }
  .dash-kpi {
    background: var(--bg-3); border-radius: 10px;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border);
  }
  .dash-kpi-label { font-size: 0.7rem; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.06em; }
  .dash-kpi-value { font-family: var(--font-display); font-size: 1.4rem; font-weight: 700; color: var(--text); margin-top: 2px; }
  .dash-kpi-delta { font-size: 0.7rem; margin-top: 2px; }
  .delta-bad { color: #f87171; }
  .delta-good { color: var(--green); }
  .dash-chart { background: var(--bg-3); border-radius: 10px; padding: 1rem; border: 1px solid var(--border); }
  .chart-label { font-size: 0.72rem; color: var(--text-3); margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; }
  .chart-bars {
    display: flex; align-items: flex-end; gap: 6px;
    height: 70px;
  }
  .chart-bar-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .chart-bar {
    width: 100%; border-radius: 4px 4px 0 0;
    background: var(--surface-2); position: relative; overflow: hidden;
    transition: height 1s ease;
  }
  .chart-bar.active { background: linear-gradient(to top, var(--green-dim), var(--green)); }
  .chart-bar-lbl { font-size: 0.62rem; color: var(--text-3); }
  .dash-machines {
    margin-top: 0.75rem; display: flex; flex-direction: column; gap: 6px;
  }
  .machine-row {
    display: flex; align-items: center; gap: 8px;
    font-size: 0.78rem;
  }
  .machine-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
  .machine-name { color: var(--text-2); flex: 1; }
  .machine-idle { color: #f87171; font-size: 0.72rem; }
  .machine-active { color: var(--green); font-size: 0.72rem; }

  /* ── FEATURES ── */
  .features { padding: 7rem 0; background: var(--bg); }
  .features-header { text-align: center; margin-bottom: 4rem; }
  .features-header .section-label { justify-content: center; }
  .features-header .section-label::before { display: none; }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    background: var(--surface);
  }
  @media (max-width: 900px) { .features-grid { grid-template-columns: 1fr; } }
  @media (min-width: 901px) and (max-width: 1100px) { .features-grid { grid-template-columns: repeat(2, 1fr); } }

  .feature-cell {
    padding: 2.2rem 2rem;
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    position: relative; overflow: hidden;
    transition: background 0.2s;
  }
  .feature-cell:hover { background: var(--surface-2); }
  .feature-cell:nth-child(3n) { border-right: none; }
  .feature-cell:nth-last-child(-n+3) { border-bottom: none; }
  @media (max-width: 900px) {
    .feature-cell { border-right: none; }
    .feature-cell:last-child { border-bottom: none; }
  }
  .feature-icon-wrap {
    width: 44px; height: 44px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    background: var(--green-glow-2); border: 1px solid rgba(34,197,94,0.2);
    font-size: 1.2rem; margin-bottom: 1.25rem;
  }
  .feature-title {
    font-family: var(--font-display); font-size: 1.05rem; font-weight: 700;
    color: var(--text); margin-bottom: 0.5rem;
  }
  .feature-desc { font-size: 0.88rem; color: var(--text-2); line-height: 1.65; }
  .feature-corner {
    position: absolute; top: 1.25rem; right: 1.25rem;
    font-size: 0.65rem; font-weight: 600; letter-spacing: 0.06em;
    text-transform: uppercase; padding: 3px 8px; border-radius: 5px;
    background: rgba(34,197,94,0.1); color: var(--green);
    border: 1px solid rgba(34,197,94,0.2);
  }

  /* ── HOW IT WORKS ── */
  .hiw { padding: 7rem 0; background: var(--bg-2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
  .hiw-header { text-align: center; margin-bottom: 4rem; }
  .hiw-header .section-label { justify-content: center; }
  .hiw-header .section-label::before { display: none; }

  .hiw-flow {
    display: flex; align-items: center; justify-content: center;
    gap: 0; flex-wrap: wrap;
  }
  .hiw-step {
    display: flex; flex-direction: column; align-items: center; text-align: center;
    width: 200px;
  }
  .hiw-step-icon {
    width: 72px; height: 72px; border-radius: 20px;
    background: var(--surface); border: 1px solid var(--border-2);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.8rem; position: relative;
    transition: border-color 0.2s, box-shadow 0.2s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
  }
  .hiw-step:hover .hiw-step-icon {
    border-color: rgba(34,197,94,0.4);
    box-shadow: 0 0 30px var(--green-glow);
  }
  .hiw-step-num {
    position: absolute; top: -8px; right: -8px;
    width: 22px; height: 22px; border-radius: 50%;
    background: var(--green); color: #fff;
    font-size: 0.65rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display);
  }
  .hiw-step-name { font-weight: 600; font-size: 0.95rem; margin-top: 1rem; color: var(--text); }
  .hiw-step-desc { font-size: 0.8rem; color: var(--text-2); margin-top: 0.4rem; line-height: 1.5; }
  .hiw-arrow {
    flex: 1; min-width: 40px; max-width: 80px;
    display: flex; align-items: flex-start; justify-content: center;
    padding-top: 35px; color: var(--text-3); font-size: 1.2rem;
  }
  @media (max-width: 700px) {
    .hiw-flow { flex-direction: column; gap: 1.5rem; }
    .hiw-arrow { display: none; }
  }

  /* ── DOWNLOAD ── */
  .download { padding: 7rem 0; background: var(--bg); }
  .download-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 5rem; align-items: flex-start;
  }
  @media (max-width: 900px) {
    .download-inner { grid-template-columns: 1fr; gap: 3rem; }
  }
  .os-tabs {
    display: flex; gap: 6px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 5px;
    margin-bottom: 1.5rem;
    max-width: fit-content;
  }
  .os-tab {
    padding: 0.5rem 1.1rem; border-radius: 8px; border: none;
    background: transparent; cursor: pointer; font-size: 0.875rem;
    font-weight: 500; color: var(--text-2); font-family: var(--font-body);
    transition: background 0.2s, color 0.2s;
    display: flex; align-items: center; gap: 6px;
    position: relative;
  }
  .os-tab.active {
    background: var(--surface-2); color: var(--text);
    box-shadow: 0 1px 4px rgba(0,0,0,0.3);
  }
  .os-tab:hover:not(.active):not(:disabled) { color: var(--text); }
  .os-tab:disabled { opacity: 0.5; cursor: not-allowed; }
  .os-soon {
    font-size: 0.6rem; font-weight: 700; text-transform: uppercase;
    background: rgba(251,191,36,0.15); color: #fbbf24;
    padding: 2px 5px; border-radius: 4px; letter-spacing: 0.05em;
    border: 1px solid rgba(251,191,36,0.25);
  }
  .dl-card {
    background: var(--surface); border: 1px solid var(--border-2);
    border-radius: var(--radius-lg); overflow: hidden;
  }
  .dl-card-header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .dl-card-os-icon { font-size: 1.4rem; }
  .dl-card-title { font-weight: 600; font-size: 1rem; color: var(--text); }
  .dl-card-sub { font-size: 0.8rem; color: var(--text-3); margin-top: 1px; }
  .dl-card-body { padding: 1.5rem; }
  .cmd-block {
    background: var(--bg-3); border-radius: 10px;
    border: 1px solid var(--border);
    overflow: hidden; margin-bottom: 1rem;
  }
  .cmd-block-label {
    padding: 0.5rem 1rem; background: var(--bg);
    font-size: 0.7rem; color: var(--text-3); letter-spacing: 0.06em;
    text-transform: uppercase; border-bottom: 1px solid var(--border);
    display: flex; justify-content: space-between; align-items: center;
  }
  .cmd-copy {
    background: none; border: none; cursor: pointer;
    color: var(--text-3); font-size: 0.75rem; font-family: var(--font-body);
    display: flex; align-items: center; gap: 4px;
    padding: 2px 8px; border-radius: 5px;
    transition: color 0.2s, background 0.2s;
  }
  .cmd-copy:hover { color: var(--text); background: var(--surface); }
  .cmd-copy.copied { color: var(--green); }
  .cmd-code {
    padding: 1rem 1rem;
    font-family: 'Courier New', monospace; font-size: 0.82rem;
    color: var(--cyan); line-height: 1.6;
    white-space: pre-wrap; word-break: break-all;
  }
  .dl-note { font-size: 0.8rem; color: var(--text-3); line-height: 1.6; }
  .dl-note a { color: var(--green); text-decoration: none; }
  .dl-note a:hover { text-decoration: underline; }
  .dl-unavailable {
    padding: 2.5rem; text-align: center;
    color: var(--text-3); font-size: 0.9rem;
  }
  .dl-unavailable-icon { font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.5; }

  /* ── INSTALL GUIDE ── */
  .install { padding: 7rem 0; background: var(--bg-2); border-top: 1px solid var(--border); }
  .install-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 5rem; align-items: flex-start;
  }
  @media (max-width: 900px) { .install-inner { grid-template-columns: 1fr; gap: 3rem; } }
  .steps-list { display: flex; flex-direction: column; gap: 0; }
  .step-item {
    display: flex; gap: 1rem;
    padding: 1.5rem 0; border-bottom: 1px solid var(--border);
    position: relative;
  }
  .step-item:last-child { border-bottom: none; }
  .step-num-wrap { flex-shrink: 0; }
  .step-num {
    width: 32px; height: 32px; border-radius: 50%;
    border: 1px solid var(--border-2);
    background: var(--surface);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display); font-size: 0.8rem; font-weight: 700;
    color: var(--green);
  }
  .step-content {}
  .step-title { font-weight: 600; font-size: 0.95rem; color: var(--text); margin-bottom: 0.3rem; }
  .step-desc { font-size: 0.85rem; color: var(--text-2); line-height: 1.6; }
  .step-code-inline {
    display: inline; background: var(--bg-3);
    padding: 1px 6px; border-radius: 5px; font-size: 0.8rem;
    font-family: monospace; color: var(--cyan); border: 1px solid var(--border);
  }
  .doc-card {
    background: var(--surface); border: 1px solid var(--border-2);
    border-radius: var(--radius-lg); padding: 2rem;
    position: sticky; top: 80px;
  }
  .doc-card-title { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; color: var(--text); margin-bottom: 0.5rem; }
  .doc-card-sub { font-size: 0.875rem; color: var(--text-2); line-height: 1.6; margin-bottom: 1.5rem; }
  .doc-links { display: flex; flex-direction: column; gap: 0.75rem; }
  .doc-link {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0.9rem 1.1rem;
    background: var(--bg-3); border: 1px solid var(--border);
    border-radius: 10px; text-decoration: none;
    color: var(--text-2); font-size: 0.875rem; font-weight: 500;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .doc-link:hover { border-color: var(--border-2); color: var(--text); background: var(--surface); }
  .doc-link span { display: flex; align-items: center; gap: 8px; }

  /* ── FOOTER ── */
  footer {
    background: var(--bg-2); border-top: 1px solid var(--border);
    padding: 3rem 0 2rem;
  }
  .footer-inner {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 2rem;
  }
  .footer-left {}
  .footer-logo-row {
    display: flex; align-items: center; gap: 10px;
    font-family: var(--font-display); font-weight: 700; font-size: 1.1rem; color: var(--text);
    margin-bottom: 0.5rem;
    text-decoration: none;
  }
  .footer-tagline { font-size: 0.82rem; color: var(--text-3); }
  .footer-links {
    display: flex; gap: 1.5rem; flex-wrap: wrap; align-items: center;
  }
  .footer-links a {
    font-size: 0.875rem; color: var(--text-2); text-decoration: none;
    transition: color 0.2s;
    display: flex; align-items: center; gap: 6px;
  }
  .footer-links a:hover { color: var(--text); }
  .footer-sep { color: var(--text-3); font-size: 0.75rem; }
  .footer-bottom {
    margin-top: 2rem; padding-top: 1.5rem;
    border-top: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 1rem;
  }
  .footer-copy { font-size: 0.8rem; color: var(--text-3); }
  .footer-license {
    font-size: 0.8rem; color: var(--text-3);
    display: flex; align-items: center; gap: 6px;
  }
`;

// ─── DATA ──────────────────────────────────────────────────────────────────
const FEATURES = [
  { icon: "⚡", tag: "Core", title: "Idle Detection Engine", desc: "Monitors CPU, GPU, mouse, and keyboard signals in real time. Flags machines that have been idle for configurable durations — minutes, not hours." },
  { icon: "🔋", tag: "Core", title: "Energy Waste Calculation", desc: "Converts idle time into kilowatt-hours and estimated cost using your local electricity rate. See exactly how much energy sits idle across your entire fleet." },
  { icon: "📊", tag: "Core", title: "Centralized Dashboard", desc: "A single pane of glass across all monitored machines. Filter by lab, department, or machine group. Export reports as CSV or PDF." },
  { icon: "🤖", tag: "Agent", title: "Auto Machine Registration", desc: "Agents self-register on first launch. No manual provisioning, no configuration files. Point them at your server and they connect automatically." },
  { icon: "🖥️", tag: "Agent", title: "Cross-Platform Agent", desc: "Native agents for Windows and Linux. Minimal footprint, runs as a background service. Under 30 MB memory. No GUI, no interruptions." },
  { icon: "🔐", tag: "Security", title: "Secure Authentication", desc: "JWT-based token auth between agents and server. TLS encrypted transport. Role-based access control — admins, viewers, operators." },
];

const HIW_STEPS = [
  { icon: "🖥️", num: 1, name: "Agent", desc: "Runs silently on each monitored machine. Detects idle state, collects metrics." },
  { icon: "🌐", num: 2, name: "Server", desc: "Central API receives reports from all agents. Processes and stores telemetry." },
  { icon: "🗄️", num: 3, name: "Database", desc: "Time-series storage of energy events, machine state, and cost calculations." },
  { icon: "📈", num: 4, name: "Dashboard", desc: "Live views, historical trends, reports. Accessible from any browser." },
];

const OS_DATA = {
  windows: {
    icon: "🪟", label: "Windows", available: true,
    version: "v1.4.2  ·  Windows 10 / 11  ·  x64",
    commands: [
      { label: "Download Installer", code: "# Download the installer\ncurl -L https://releases.greenops.io/agent/windows/greenops-agent-1.4.2-setup.exe -o greenops-setup.exe" },
      { label: "Run Installer", code: "# Run with your server address\ngreenops-setup.exe /SERVER=https://your-server:8080 /SILENT" },
    ],
    note: <>After installation, GreenOps Agent runs as a Windows Service. Manage it via <code className="step-code-inline">services.msc</code> or the <a href="#">docs</a>.</>
  },
  linux: {
    icon: "🐧", label: "Linux", available: true,
    version: "v1.4.2  ·  Ubuntu 20.04+, Debian 11+, RHEL 8+",
    commands: [
      { label: "One-line Install", code: "curl -fsSL https://releases.greenops.io/install.sh | sudo bash -s -- --server https://your-server:8080" },
      { label: "Manual via apt", code: "# Add GreenOps repository\ncurl -fsSL https://releases.greenops.io/gpg | sudo gpg --dearmor -o /usr/share/keyrings/greenops.gpg\necho \"deb [signed-by=/usr/share/keyrings/greenops.gpg] https://apt.greenops.io stable main\" | sudo tee /etc/apt/sources.list.d/greenops.list\n\n# Install\nsudo apt update && sudo apt install greenops-agent" },
    ],
    note: <>The agent registers as a <code className="step-code-inline">systemd</code> service. View logs with <code className="step-code-inline">journalctl -u greenops-agent -f</code>. See the <a href="#">Linux guide</a>.</>
  },
  macos: { icon: "🍎", label: "macOS", available: false }
};

const INSTALL_STEPS = [
  { n: "01", title: "Deploy the Server", desc: <>Run the GreenOps server on any Linux host or container. Pull the Docker image with <span className="step-code-inline">docker pull greenops/server:latest</span> and start it.</> },
  { n: "02", title: "Install the Agent", desc: "Download and install the agent on each machine you want to monitor. Choose your OS above and follow the install command." },
  { n: "03", title: "Agent Auto-Registers", desc: <>On first run the agent contacts your server and registers itself. Check the dashboard at <span className="step-code-inline">http://your-server:3000</span> — the machine should appear within 30 seconds.</> },
  { n: "04", title: "Configure Thresholds", desc: "Set idle detection thresholds and your electricity cost per kWh in the dashboard. GreenOps will calculate cost in real time from there." },
  { n: "05", title: "Review & Act", desc: "Use scheduled reports and live alerts to identify the biggest wasters. Take action — wake on LAN, notifications, or automatic shutdown policies." },
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch (_) {
      const ta = document.createElement("textarea"); ta.value = text;
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className={`cmd-copy ${copied ? "copied" : ""}`} onClick={copy}>
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealBox({ children, className = "", delay = "" }) {
  const ref = useReveal();
  return <div ref={ref} className={`reveal ${delay} ${className}`}>{children}</div>;
}

// ─── SECTIONS ──────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav className="nav" style={scrolled ? { background: "rgba(9,13,18,0.95)" } : {}}>
      <a className="nav-logo" href="#">
        <div className="logo-mark">G</div>
        GreenOps
      </a>
      <ul className="nav-links">
        <li><a href="#proof">Why GreenOps</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#how-it-works">How It Works</a></li>
        <li><a href="#download">Download</a></li>
        <li><a href="#docs">Docs</a></li>
        <li><a href="#download" className="nav-cta">Download Agent</a></li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="hero-badge"><div className="hero-badge-dot" />Open Source · Self-Hosted · Free</div>
      <h1>Stop paying for <span className="accent">idle machines</span>.</h1>
      <p className="hero-sub">GreenOps monitors your lab and office computers in real time, calculates electricity wasted by idle machines, and helps you act on it.</p>
      <div className="hero-actions">
        <a href="#download" className="btn-primary">↓ Download Agent</a>
        <a href="#docs" className="btn-secondary">📄 Documentation</a>
      </div>
      <div className="hero-stats">
        <div className="hero-stat"><div className="hero-stat-value">~40%</div><div className="hero-stat-label">Avg idle time in labs</div></div>
        <div className="hero-stat"><div className="hero-stat-value">$280</div><div className="hero-stat-label">Wasted per machine / year</div></div>
        <div className="hero-stat"><div className="hero-stat-value">&lt;30 MB</div><div className="hero-stat-label">Agent memory footprint</div></div>
      </div>
    </section>
  );
}

const BAR_HEIGHTS = [38, 62, 45, 78, 55, 90, 48, 70, 100, 63, 82, 58];
const BAR_LABELS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun","Mon","Tue","Wed","Thu","Fri"];

function DashboardMock() {
  return (
    <div className="dashboard-mock">
      <div className="dash-bar">
        <div className="dash-dot dash-dot-r"/><div className="dash-dot dash-dot-y"/><div className="dash-dot dash-dot-g"/>
        <span className="dash-title">GreenOps Dashboard — Labs Overview</span>
      </div>
      <div className="dash-body">
        <div className="dash-kpis">
          <div className="dash-kpi"><div className="dash-kpi-label">Machines</div><div className="dash-kpi-value">142</div><div className="dash-kpi-delta delta-bad">⬆ 12 idle now</div></div>
          <div className="dash-kpi"><div className="dash-kpi-label">Energy Wasted</div><div className="dash-kpi-value">4.2 kWh</div><div className="dash-kpi-delta delta-bad">today</div></div>
          <div className="dash-kpi"><div className="dash-kpi-label">Est. Cost</div><div className="dash-kpi-value">$1.84</div><div className="dash-kpi-delta delta-good">↓ 22% vs last wk</div></div>
        </div>
        <div className="dash-chart">
          <div className="chart-label">Idle Energy (Wh) — Last 12 Days</div>
          <div className="chart-bars">
            {BAR_HEIGHTS.map((h, i) => (
              <div className="chart-bar-wrap" key={i}>
                <div className={`chart-bar ${i === 11 ? "active" : ""}`} style={{ height: `${h}%` }} />
                <div className="chart-bar-lbl">{BAR_LABELS[i]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-machines">
          {[
            { name: "lab-pc-04", status: "idle", time: "48 min idle" },
            { name: "lab-pc-11", status: "idle", time: "2h 3min idle" },
            { name: "workstation-3", status: "active", time: "Active" },
            { name: "lab-pc-07", status: "idle", time: "1h 17min idle" },
          ].map((m) => (
            <div className="machine-row" key={m.name}>
              <div className="machine-dot" style={{ background: m.status === "idle" ? "#f87171" : "#22c55e" }} />
              <span className="machine-name">{m.name}</span>
              <span className={m.status === "idle" ? "machine-idle" : "machine-active"}>{m.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Proof() {
  return (
    <section className="proof" id="proof">
      <div className="container">
        <div className="proof-inner">
          <div>
            <RevealBox>
              <div className="section-label">The Problem</div>
              <h2 className="section-title">Computers waste energy<br />when nobody is watching.</h2>
              <p className="section-body">In labs and offices, machines sit powered on and idle for hours — through lunch breaks, evenings, and weekends. Most organisations have no visibility into how much electricity this costs them.</p>
            </RevealBox>
            <RevealBox className="proof-cost-block" delay="reveal-delay-1">
              <div className="proof-cost-row">
                <span className="cost-icon">💸</span>
                <div className="cost-info"><div className="cost-label">Annual waste per idle workstation</div><div className="cost-value">$180 – $420</div></div>
                <span className="cost-badge">Wasted</span>
              </div>
              <div className="proof-cost-row">
                <span className="cost-icon">⏱️</span>
                <div className="cost-info"><div className="cost-label">Average idle time in university labs</div><div className="cost-value">38–52% of uptime</div></div>
                <span className="cost-badge">Unmonitored</span>
              </div>
              <div className="proof-cost-row">
                <span className="cost-icon">🌱</span>
                <div className="cost-info"><div className="cost-label">CO₂ saved with GreenOps monitoring</div><div className="cost-value">Up to 60 kg / machine / yr</div></div>
                <span className="cost-badge green">Recoverable</span>
              </div>
            </RevealBox>
          </div>
          <RevealBox delay="reveal-delay-2">
            <DashboardMock />
          </RevealBox>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <RevealBox className="features-header">
          <div className="section-label">Platform capabilities</div>
          <h2 className="section-title">Everything you need.<br />Nothing you don't.</h2>
        </RevealBox>
        <RevealBox delay="reveal-delay-1">
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div className="feature-cell" key={f.title}>
                <div className="feature-icon-wrap">{f.icon}</div>
                <div className="feature-corner">{f.tag}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </RevealBox>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="hiw" id="how-it-works">
      <div className="container">
        <RevealBox className="hiw-header">
          <div className="section-label">Architecture</div>
          <h2 className="section-title">Simple by design.</h2>
          <p className="section-body" style={{ margin: "1rem auto 0", textAlign: "center" }}>A lightweight agent on each machine. A central server you control. No cloud dependency, no vendor lock-in.</p>
        </RevealBox>
        <RevealBox delay="reveal-delay-1">
          <div className="hiw-flow">
            {HIW_STEPS.map((s, i) => (
              <>
                <div className="hiw-step" key={s.name}>
                  <div className="hiw-step-icon">
                    {s.icon}
                    <span className="hiw-step-num">{s.num}</span>
                  </div>
                  <div className="hiw-step-name">{s.name}</div>
                  <div className="hiw-step-desc">{s.desc}</div>
                </div>
                {i < HIW_STEPS.length - 1 && <div className="hiw-arrow" key={`arrow-${i}`}>→</div>}
              </>
            ))}
          </div>
        </RevealBox>
      </div>
    </section>
  );
}

function Download() {
  const [os, setOs] = useState("windows");
  const data = OS_DATA[os];

  return (
    <section className="download" id="download">
      <div className="container">
        <div className="download-inner">
          <div>
            <RevealBox>
              <div className="section-label">Download</div>
              <h2 className="section-title">Install the agent<br />in under <span>2 minutes</span>.</h2>
              <p className="section-body">The GreenOps agent runs silently in the background. One command to install, zero configuration on the machine side.</p>
            </RevealBox>
            <RevealBox delay="reveal-delay-1" style={{ marginTop: "2.5rem" }}>
              <div className="os-tabs">
                {Object.entries(OS_DATA).map(([key, v]) => (
                  <button
                    key={key}
                    className={`os-tab ${os === key ? "active" : ""}`}
                    onClick={() => v.available && setOs(key)}
                    disabled={!v.available}
                  >
                    {v.icon} {v.label}
                    {!v.available && <span className="os-soon">Soon</span>}
                  </button>
                ))}
              </div>
              {data.available ? (
                <div className="dl-card">
                  <div className="dl-card-header">
                    <span className="dl-card-os-icon">{data.icon}</span>
                    <div>
                      <div className="dl-card-title">GreenOps Agent — {data.label}</div>
                      <div className="dl-card-sub">{data.version}</div>
                    </div>
                  </div>
                  <div className="dl-card-body">
                    {data.commands.map((cmd) => (
                      <div className="cmd-block" key={cmd.label}>
                        <div className="cmd-block-label">
                          <span>{cmd.label}</span>
                          <CopyButton text={cmd.code} />
                        </div>
                        <div className="cmd-code">{cmd.code}</div>
                      </div>
                    ))}
                    <p className="dl-note">{data.note}</p>
                  </div>
                </div>
              ) : (
                <div className="dl-card">
                  <div className="dl-unavailable">
                    <div className="dl-unavailable-icon">{data.icon}</div>
                    <p>macOS support is in development.</p>
                    <p style={{ marginTop: "0.5rem", fontSize: "0.8rem" }}>
                      <a href="#" style={{ color: "var(--green)" }}>Star the repo</a> to get notified when it ships.
                    </p>
                  </div>
                </div>
              )}
            </RevealBox>
          </div>
          <RevealBox delay="reveal-delay-2">
            <div style={{ paddingTop: "0rem" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--text)", marginBottom: "1.5rem" }}>Server Requirements</h3>
              {[
                { label: "Runtime", value: "Docker 20+ or Node.js 18 LTS" },
                { label: "Database", value: "PostgreSQL 14+ (included in Docker Compose)" },
                { label: "Memory", value: "512 MB minimum, 1 GB recommended" },
                { label: "Ports", value: "8080 (API), 3000 (Dashboard)" },
                { label: "OS", value: "Any Linux x64, ARM64 supported" },
              ].map((r) => (
                <div key={r.label} style={{ display: "flex", padding: "0.9rem 0", borderBottom: "1px solid var(--border)", gap: "1rem", alignItems: "center" }}>
                  <span style={{ color: "var(--text-3)", fontSize: "0.82rem", width: "100px", flexShrink: 0 }}>{r.label}</span>
                  <span style={{ color: "var(--text-2)", fontSize: "0.85rem", fontFamily: "monospace" }}>{r.value}</span>
                </div>
              ))}
              <div style={{ marginTop: "1.5rem" }}>
                <div className="cmd-block">
                  <div className="cmd-block-label">
                    <span>Docker Compose — Quick Start</span>
                    <CopyButton text={"docker compose -f https://raw.githubusercontent.com/greenops/greenops/main/docker-compose.yml up -d"} />
                  </div>
                  <div className="cmd-code">{"docker compose \\\n  -f https://raw.githubusercontent.com/greenops/greenops/main/docker-compose.yml \\\n  up -d"}</div>
                </div>
              </div>
            </div>
          </RevealBox>
        </div>
      </div>
    </section>
  );
}

function InstallGuide() {
  return (
    <section className="install" id="docs">
      <div className="container">
        <div className="install-inner">
          <div>
            <RevealBox>
              <div className="section-label">Installation Guide</div>
              <h2 className="section-title">Up and running<br />in 5 steps.</h2>
              <p className="section-body">No DevOps expertise required. GreenOps is designed to be deployed by anyone comfortable with a terminal.</p>
            </RevealBox>
            <RevealBox delay="reveal-delay-1" style={{ marginTop: "2rem" }}>
              <div className="steps-list">
                {INSTALL_STEPS.map((s) => (
                  <div className="step-item" key={s.n}>
                    <div className="step-num-wrap"><div className="step-num">{s.n}</div></div>
                    <div className="step-content">
                      <div className="step-title">{s.title}</div>
                      <div className="step-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealBox>
          </div>
          <RevealBox delay="reveal-delay-2">
            <div className="doc-card">
              <div className="doc-card-title">Documentation</div>
              <div className="doc-card-sub">Detailed guides, API reference, configuration options, and integration examples.</div>
              <div className="doc-links">
                {[
                  { icon: "📖", label: "Getting Started Guide", href: "#" },
                  { icon: "⚙️", label: "Agent Configuration", href: "#" },
                  { icon: "🌐", label: "Server Setup & Docker", href: "#" },
                  { icon: "🔌", label: "REST API Reference", href: "#" },
                  { icon: "🔔", label: "Alerts & Webhooks", href: "#" },
                  { icon: "📤", label: "Export & Reporting", href: "#" },
                ].map((l) => (
                  <a className="doc-link" href={l.href} key={l.label}>
                    <span>{l.icon} {l.label}</span>
                    <span style={{ color: "var(--text-3)", fontSize: "0.8rem" }}>→</span>
                  </a>
                ))}
              </div>
              <div style={{ marginTop: "1.5rem", padding: "1rem", background: "var(--bg-3)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "0.78rem", color: "var(--text-3)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>Community</div>
                <a href="#" style={{ color: "var(--text-2)", fontSize: "0.875rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
                  GitHub Discussions & Issues
                </a>
              </div>
            </div>
          </RevealBox>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <a className="footer-logo-row" href="#">
              <div className="logo-mark">G</div>
              GreenOps
            </a>
            <div className="footer-tagline">Idle machine monitoring for labs and offices.</div>
          </div>
          <div className="footer-links">
            <a href="#"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a>
            <span className="footer-sep">·</span>
            <a href="#">Documentation</a>
            <span className="footer-sep">·</span>
            <a href="#">Changelog</a>
            <span className="footer-sep">·</span>
            <a href="#">MIT License</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© {new Date().getFullYear()} GreenOps. Open source under the MIT License.</div>
          <div className="footer-license">Built with 💚 for greener infrastructure</div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────
export default function GreenOpsApp() {
  return (
    <>
      <style>{styles}</style>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Features />
        <HowItWorks />
        <Download />
        <InstallGuide />
      </main>
      <Footer />
    </>
  );
}
