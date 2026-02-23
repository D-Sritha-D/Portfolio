"use client";

import { useState, useEffect } from "react";

const PARTICLES = [
  { w: 5,  h: 5,  color: '#FFB3D9', left: 12,  top: 23, dur: 3.0, delay: 0.0 },
  { w: 7,  h: 7,  color: '#B3E5FF', left: 78,  top: 45, dur: 6.8, delay: 0.5 },
  { w: 4,  h: 4,  color: '#D4B3FF', left: 34,  top: 67, dur: 5.2, delay: 1.0 },
  { w: 8,  h: 8,  color: '#FFFBB3', left: 56,  top: 12, dur: 3.4, delay: 0.3 },
  { w: 5,  h: 5,  color: '#B3FFD4', left: 89,  top: 78, dur: 4.6, delay: 1.2 },
  { w: 6,  h: 6,  color: '#FFB3D9', left: 23,  top: 89, dur: 6.1, delay: 0.7 },
  { w: 3,  h: 3,  color: '#B3E5FF', left: 67,  top: 34, dur: 5.8, delay: 1.5 },
  { w: 7,  h: 7,  color: '#D4B3FF', left: 45,  top: 56, dur: 3.9, delay: 0.2 },
  { w: 4,  h: 4,  color: '#FFFBB3', left: 90,  top: 20, dur: 4.3, delay: 0.9 },
  { w: 8,  h: 8,  color: '#B3FFD4', left: 5,   top: 50, dur: 6.7, delay: 1.8 },
  { w: 5,  h: 5,  color: '#FFB3D9', left: 30,  top: 10, dur: 3.5, delay: 0.4 },
  { w: 6,  h: 6,  color: '#B3E5FF', left: 60,  top: 85, dur: 5.1, delay: 1.1 },
  { w: 3,  h: 3,  color: '#D4B3FF', left: 15,  top: 60, dur: 6.4, delay: 0.6 },
  { w: 7,  h: 7,  color: '#FFFBB3', left: 75,  top: 15, dur: 3.2, delay: 1.4 },
  { w: 5,  h: 5,  color: '#B3FFD4', left: 50,  top: 40, dur: 4.9, delay: 0.8 },
  { w: 4,  h: 4,  color: '#FFB3D9', left: 85,  top: 65, dur: 3.7, delay: 1.6 },
  { w: 8,  h: 8,  color: '#B3E5FF', left: 40,  top: 95, dur: 5.5, delay: 0.1 },
  { w: 6,  h: 6,  color: '#D4B3FF', left: 70,  top: 5,  dur: 4.2, delay: 1.3 },
];

const DEV_STATS = [
  { label: "Dark mode",           value: "Always",       color: "#D4B3FF" },
  { label: "Tabs open right now", value: "27+",          color: "#B3E5FF" },
  { label: "Preferred bug",       value: "Reproducible", color: "#A5D6A7" },
  { label: "Coffee : code ratio", value: "3 : 1",        color: "#FFE082" },
];

const HARD_LESSONS = [
  { icon: "❀", text: "Logs are your best friend." },
  { icon: "❀", text: "Works locally? It's lying ." },
  { icon: "❀", text: "Quick fix is never quick." },
  { icon: "❀", text: "Races appear in prod." },
  { icon: "❀", text: "Simple scales. Complex burns." },
];

const DEV_THOUGHTS = [
  "Caching is easy until invalidation.",
  "It's not a bug, it's an undocumented feature.",
  "Nothing is as permanent as a temporary solution that works.",
  "Documentation is a love letter to your future self.",
  "Works on my machine?? ¯\\_(ツ)_/¯",
  "Naming things is genuinely hard.",
  "Every abstraction leaks. Eventually.",
  "The real O(n²) was the friends we made along the way.",
  "git blame reveals character.",
  "There's always one more edge case.",
];

export default function About() {
  const [thoughtIndex, setThoughtIndex] = useState(0);
  const [thoughtFading, setThoughtFading] = useState(false);

  const cycleThought = () => {
    setThoughtFading(true);
    setTimeout(() => {
      setThoughtIndex((i) => (i + 1) % DEV_THOUGHTS.length);
      setThoughtFading(false);
    }, 300);
  };

  const jumpToThought = (i: number) => {
    setThoughtFading(true);
    setTimeout(() => {
      setThoughtIndex(i);
      setThoughtFading(false);
    }, 300);
  };

  useEffect(() => {
    const id = setInterval(cycleThought, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div id="about" className="about-root">

      {/* Particles */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {PARTICLES.map((p, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: `${p.w}px`, height: `${p.h}px`,
            borderRadius: '50%', background: p.color,
            left: `${p.left}%`, top: `${p.top}%`,
            opacity: 0.2,
            animation: `aboutFloat ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }} />
        ))}
      </div>

      {/* Decorative blurs */}
      <div className="blur-left" />
      <div className="blur-right" />

      <div className="about-container">

        {/* Header */}
        <div className="about-header">
          <h2 className="about-title">About Me</h2>
        </div>

        {/* ── Three-column grid ── */}
        <div className="about-grid">

          {/* ── LEFT COLUMN ── */}
          <div className="col-flex anim-1">

            {/* Photo card */}
            <div className="card photo-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/About/Me.jpeg"
                alt="Durga Sritha"
                className="photo-img"
              />
              <div className="photo-info">
                <h3 className="photo-name">Durga Sritha Dongla</h3>
                <p className="photo-role">Software Engineer</p>
                <div className="photo-location">
                  <span>📍</span><span>Gainesville, FL, USA</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bento-card stats-grid" style={{ marginTop: '1rem' }}>
              {[
                { number: '2+', label: 'Years Exp' },
                { number: '10+', label: 'Projects' },
                { number: '5+', label: 'Open Source' },
                { number: '∞', label: 'Curiosity' },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Dev Stats */}
            <div className="bento-card dev-stats-card" style={{ marginTop: '1rem' }}>
              <h4 className="bento-title">🛠 Dev Personality Stats</h4>
              <div className="dev-stats-list">
                {DEV_STATS.map((s) => (
                  <div key={s.label} className="dev-stat-row">
                    <span className="dev-stat-label">{s.label}</span>
                    <span className="dev-stat-value" style={{ color: s.color, background: `${s.color}18`, border: `1px solid ${s.color}33` }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ── CENTER COLUMN ── */}
          <div className="col-flex anim-2">
            <div className="card center-card">

              <div>
                <h3 className="section-heading pink">✨ Hey there!</h3>
                <p className="body-text">
                  I&apos;m Durga Sritha, a software engineer who enjoys turning complex problems
                  into clean architecture and reliable code.
                  I build systems that think, scale, and don&apos;t panic under pressure.
                </p>
              </div>

              <div className="divider" />

              <div>
                <h3 className="section-heading blue">🚀 My Journey</h3>
                <p className="body-text" style={{ marginBottom: '0.9rem' }}>
                  My curiosity started with simple questions:
                  Why is this slow? What happens under the hood?
                  How does this work when a million users use it?
                </p>
                <p className="body-text">
                  That curiosity turned into side projects, debugging at 2AM,
                  reading system design blogs for fun, and building applications
                  that prioritize performance and maintainability.
                </p>
              </div>

              <div className="divider" />

              {/* Education */}
              <div style={{ flex: 1 }}>
                <h3 className="section-heading purple">🎓 Education</h3>

                <div className="edu-card" style={{ marginBottom: '0.85rem' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/About/UF_logo.png" alt="UF" className="edu-logo" />
                  <div>
                    <h4 className="edu-degree">Master&apos;s in Computer Science</h4>
                    <p className="edu-school">University of Florida &mdash; 2024 to 2026</p>
                  </div>
                </div>

                <div className="edu-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/About/GITAM_logo.png" alt="GITAM" className="edu-logo" />
                  <div>
                    <h4 className="edu-degree">Bachelor&apos;s in Computer Science</h4>
                    <p className="edu-school">GITAM Deemed University &mdash; 2020 to 2024</p>
                  </div>
                </div>

                {/* Dev Thought */}
                <div className="thought-card" style={{ marginTop: '1.5rem' }}>
                  <div className="thought-icon-col">
                    <span style={{ fontSize: '1.5rem' }}>💬</span>
                    <span className="thought-label">Dev Thought</span>
                  </div>
                  <div className="thought-divider" />
                  <p className="thought-text" style={{ opacity: thoughtFading ? 0 : 1 }}>
                    &ldquo;{DEV_THOUGHTS[thoughtIndex]}&rdquo;
                  </p>
                  <div className="thought-controls">
                    <button
                      className="thought-btn"
                      onClick={cycleThought}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,179,217,0.25)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,179,217,0.12)'}
                    >next ↻</button>
                    <div className="thought-dots">
                      {DEV_THOUGHTS.map((_, i) => (
                        <div
                          key={i}
                          onClick={() => jumpToThought(i)}
                          className="thought-dot"
                          style={{
                            width: i === thoughtIndex ? '14px' : '5px',
                            background: i === thoughtIndex ? '#FFB3D9' : 'rgba(255,179,217,0.25)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="col-flex anim-3">
            <div className="right-stack">

              <div className="bento-card flex-card">
                <h4 className="bento-title">📉 Learned the Hard Way</h4>
                <div className="lessons-list">
                  {HARD_LESSONS.map((l, i) => (
                    <div key={i} className="lesson-row">
                      <span className="lesson-icon">{l.icon}</span>
                      <span>{l.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bento-card flex-card">
                <h4 className="bento-title">♡ Outside of Code</h4>
                <div className="hobbies-wrap">
                  {[
                    { emoji: '🌮', label: 'Food' },
                    { emoji: '🗺️', label: 'Vacations' },
                    { emoji: '🎧', label: 'Music' },
                    { emoji: '📖', label: 'Fantasy Novels' },
                    { emoji: '🎨', label: 'Painting' },
                  ].map((h) => (
                    <span key={h.label} className="hobby-tag">
                      <span>{h.emoji}</span><span>{h.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="bento-card flex-card">
                <h4 className="bento-title">🌱 Currently</h4>
                <div className="currently-list">
                  <div className="currently-row"><span style={{ color: '#B3E5FF' }}>Learning:</span> Frontend Engineering</div>
                  <div className="currently-row"><span style={{ color: '#D4B3FF' }}>Reading:</span> System Design & Distributed Systems architecture</div>
                  <div className="currently-row"><span style={{ color: '#FFB3D9' }}>Building:</span> Production-grade plugins at the <a href="https://cmilab.nephrology.medicine.ufl.edu/the-team/laboratory-personnel/" target="_blank" rel="noopener noreferrer" style={{color: 'rgb(251, 230, 240)', fontWeight: 800, transition: "opacity 0.2s ease" }}>CMI Lab ↗</a></div>
                </div>
              </div>

              <div className="bento-card flex-card">
                <h4 className="bento-title">🧠 Engineering Principles</h4>
                <div className="values-wrap">
                  {[
                    'Clarity over cleverness',
                    'Design for failure',
                    'Systems > hacks',
                    'Measure before optimizing'
                  ].map((v) => (
                    <span key={v} className="value-tag">{v}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="footer-divider">─────── ✿ ───────</div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700;800&display=swap');

        /* ══ ROOT ══ */
        .about-root {
          min-height: 100vh;
          background: linear-gradient(180deg, #1e1a2e 0%, #2d2640 50%, #1a1625 100%);
          position: relative;
          overflow: hidden;
          font-family: 'JetBrains Mono', 'Fira Code', monospace;
          padding: clamp(1rem, 3vw, 2rem) clamp(1rem, 4vw, 2rem) clamp(2rem, 5vw, 4rem);
        }

        .blur-left {
          position: absolute; top: 10%; left: -10%;
          width: clamp(200px, 30vw, 400px); height: clamp(200px, 30vw, 400px);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,179,217,0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .blur-right {
          position: absolute; bottom: 20%; right: -10%;
          width: clamp(250px, 35vw, 500px); height: clamp(250px, 35vw, 500px);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(179,229,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        /* ══ CONTAINER ══ */
        .about-container {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 10;
        }

        /* ══ HEADER ══ */
        .about-header {
          text-align: center;
          margin-bottom: clamp(1.25rem, 3vw, 2rem);
          animation: fadeInUp 0.8s ease-out;
        }
        .about-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800; margin: 0;
          background: linear-gradient(135deg, #FFB3D9 0%, #B3E5FF 50%, #D4B3FF 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.02em;
        }

        /* ══ GRID ══ */
        .about-grid {
          display: grid;
          grid-template-columns: 260px 1fr 280px;
          gap: clamp(1rem, 2vw, 1.5rem);
          align-items: stretch;
        }
        .col-flex { display: flex; flex-direction: column; }

        /* ══ CARDS ══ */
        .card {
          background: linear-gradient(180deg, #2a2438 0%, #1f1b29 100%);
          border-radius: 24px;
          box-shadow: 0 0 0 1px rgba(255,179,217,0.2), 0 25px 50px -12px rgba(0,0,0,0.5);
        }
        .bento-card {
          background: linear-gradient(180deg, #2a2438 0%, #1f1b29 100%);
          border-radius: 20px;
          padding: clamp(0.9rem, 1.5vw, 1.25rem);
          box-shadow: 0 0 0 1px rgba(255,179,217,0.15), 0 15px 30px -10px rgba(0,0,0,0.4);
        }
        .bento-title {
          color: rgba(255,179,217,0.9);
          font-size: clamp(0.75rem, 1.2vw, 0.85rem);
          font-weight: 600; margin: 0;
        }
        .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,179,217,0.3), transparent);
          margin: clamp(1rem, 2vw, 1.25rem) 0;
          flex-shrink: 0;
        }

        /* ══ PHOTO CARD ══ */
        .photo-card { padding: 12px; }
        .photo-img {
          width: 100%;
          height: clamp(200px, 22vw, 280px);
          object-fit: cover; border-radius: 16px;
        }
        .photo-info { text-align: center; padding: clamp(0.6rem, 1.5vw, 1rem) 1rem 0.75rem; }
        .photo-name {
          color: #fff; font-size: clamp(0.95rem, 1.5vw, 1.15rem);
          font-weight: 700; margin: 0 0 0.2rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .photo-role { color: rgba(255,179,217,0.8); font-size: clamp(0.7rem, 1vw, 0.78rem); margin: 0; }
        .photo-location {
          display: flex; align-items: center; justify-content: center;
          gap: 5px; margin-top: 0.5rem;
          color: rgba(255,255,255,0.5); font-size: clamp(0.65rem, 1vw, 0.72rem);
        }

        /* ══ STATS ══ */
        .stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.9rem; }
        .stat-number { color: #FFB3D9; font-size: clamp(1rem, 2vw, 1.2rem); font-weight: 700; font-family: 'Space Grotesk', sans-serif; }
        .stat-label { color: rgba(255,255,255,0.5); font-size: 9px; text-transform: uppercase; letter-spacing: 0.5px; }

        /* ══ DEV STATS ══ */
        .dev-stats-card { flex: 1; display: flex; flex-direction: column; }
        .dev-stats-list { margin-top: 0.85rem; display: flex; flex-direction: column; gap: 2px; flex: 1; }
        .dev-stat-row {
          display: flex; justify-content: space-between; align-items: center;
          font-size: clamp(10px, 1.1vw, 11px); padding: 6px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .dev-stat-label { color: rgba(255,255,255,0.55); }
        .dev-stat-value { font-weight: 600; padding: 2px 8px; border-radius: 8px; }

        /* ══ CENTER CARD ══ */
        .center-card { padding: clamp(1.25rem, 2.5vw, 2rem); flex: 1; display: flex; flex-direction: column; }
        .section-heading {
          font-size: clamp(0.9rem, 1.5vw, 1.1rem);
          font-weight: 600; margin: 0 0 0.9rem;
          font-family: 'Space Grotesk', sans-serif;
          display: flex; align-items: center; gap: 0.5rem;
        }
        .section-heading.pink  { color: #FFB3D9; }
        .section-heading.blue  { color: #B3E5FF; }
        .section-heading.purple{ color: #D4B3FF; }
        .body-text { color: rgba(255,255,255,0.8); font-size: clamp(0.78rem, 1.2vw, 0.9rem); line-height: 1.8; margin: 0; }

        /* ══ EDUCATION ══ */
        .edu-card {
          display: flex; gap: 1rem; padding: clamp(0.6rem, 1.5vw, 0.85rem) 1rem;
          border-radius: 14px; background: rgba(255,255,255,0.03);
          border: 1px solid rgba(212,179,255,0.15); align-items: center;
        }
        .edu-logo { width: clamp(36px, 4vw, 46px); height: clamp(36px, 4vw, 46px); object-fit: contain; border-radius: 10px; background: #fff; padding: 2px; flex-shrink: 0; }
        .edu-degree { color: #fff; font-size: clamp(0.8rem, 1.2vw, 0.92rem); font-weight: 600; margin: 0 0 0.2rem; font-family: 'Space Grotesk', sans-serif; }
        .edu-school { color: rgba(255,179,217,0.75); font-size: clamp(0.7rem, 1vw, 0.78rem); margin: 0; }

        /* ══ DEV THOUGHT ══ */
        .thought-card {
          background: linear-gradient(135deg, rgba(255,179,217,0.06) 0%, rgba(179,229,255,0.06) 50%, rgba(212,179,255,0.06) 100%);
          border-radius: 20px; border: 1px solid rgba(255,179,217,0.2);
          padding: clamp(1rem, 2vw, 1.5rem) clamp(1rem, 2.5vw, 2rem);
          display: flex; align-items: center; gap: clamp(0.75rem, 2vw, 1.75rem);
          box-shadow: 0 0 0 1px rgba(255,179,217,0.08), 0 15px 30px -10px rgba(0,0,0,0.3);
          flex-wrap: wrap;
        }
        .thought-icon-col { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .thought-label { color: rgba(255,179,217,0.7); font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; white-space: nowrap; }
        .thought-divider { width: 1px; align-self: stretch; background: rgba(255,179,217,0.2); flex-shrink: 0; }
        .thought-text {
          flex: 1; min-width: 120px; margin: 0;
          font-size: clamp(0.78rem, 1.2vw, 0.95rem); font-style: italic;
          color: rgba(255,255,255,0.88); line-height: 1.6;
          transition: opacity 0.3s ease;
        }
        .thought-controls { flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .thought-btn {
          background: rgba(255,179,217,0.12); border: 1px solid rgba(255,179,217,0.3);
          border-radius: 10px; color: #FFB3D9; font-size: 11px;
          padding: 5px 12px; cursor: pointer; font-family: inherit;
          font-weight: 600; transition: background 0.2s; white-space: nowrap;
        }
        .thought-dots { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; justify-content: center; max-width: 80px; }
        .thought-dot { height: 5px; border-radius: 3px; transition: all 0.3s ease; cursor: pointer; }

        /* ══ RIGHT COLUMN ══ */
        .right-stack { flex: 1; display: flex; flex-direction: column; gap: clamp(0.75rem, 1.5vw, 1rem); }
        .flex-card { flex: 1; display: flex; flex-direction: column; }

        .lessons-list { margin-top: 0.75rem; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
        .lesson-row { display: flex; align-items: flex-start; gap: 8px; font-size: clamp(10px, 1.1vw, 11px); color: rgba(255,255,255,0.7); line-height: 1.55; padding: 4px 0; }
        .lesson-icon { flex-shrink: 0; font-size: 13px; }

        .hobbies-wrap { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 0.75rem; }
        .hobby-tag { display: flex; align-items: center; gap: 4px; padding: 6px 10px; background: rgba(255,255,255,0.08); border-radius: 20px; font-size: clamp(10px, 1.1vw, 11px); color: rgba(255,255,255,0.85); }

        .currently-list { margin-top: 0.75rem; flex: 1; display: flex; flex-direction: column; justify-content: space-around; }
        .currently-row { color: rgba(255,255,255,0.7); font-size: clamp(10px, 1.1vw, 12px); padding: 2px 0; }

        .values-wrap { margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 6px; }
        .value-tag { padding: 4px 10px; background: linear-gradient(135deg, rgba(255,179,217,0.2) 0%, rgba(179,229,255,0.2) 100%); border-radius: 12px; font-size: clamp(9px, 1vw, 10px); color: rgba(255,255,255,0.8); border: 1px solid rgba(255,179,217,0.2); }

        .footer-divider { text-align: center; margin-top: clamp(2rem, 4vw, 3rem); color: rgba(255,179,217,0.4); font-size: 12px; letter-spacing: 2px; }

        /* ══ ANIMATIONS ══ */
        .anim-1 { animation: fadeInUp 0.8s ease-out 0.1s both; }
        .anim-2 { animation: fadeInUp 0.8s ease-out 0.2s both; }
        .anim-3 { animation: fadeInUp 0.8s ease-out 0.3s both; }
        @keyframes aboutFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%       { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ══ RESPONSIVE ══ */

        /* Tablet landscape: 2-col, left spans full width on top */
        @media (max-width: 1100px) {
          .about-grid {
            grid-template-columns: 240px 1fr 260px;
            gap: 1rem;
          }
        }

        /* Tablet portrait: sidebar + main, no right column */
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 220px 1fr;
            grid-template-rows: auto auto;
          }
          /* Right column drops below, spans full width */
          .col-flex:nth-child(3) {
            grid-column: 1 / -1;
          }
          .right-stack {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .flex-card {
            flex: 1 1 calc(50% - 0.5rem);
            min-width: 200px;
          }
        }

        /* Mobile: single column stack */
        @media (max-width: 640px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
          .col-flex:nth-child(3) {
            grid-column: 1;
          }
          /* Left column: photo + stats side by side */
          .col-flex:first-child {
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto auto;
            gap: 0.75rem;
          }
          .photo-card {
            grid-column: 1 / -1; /* photo spans full width */
          }
          .photo-img { height: clamp(180px, 50vw, 260px); }
          .right-stack {
            flex-direction: row;
            flex-wrap: wrap;
          }
          .flex-card {
            flex: 1 1 calc(50% - 0.5rem);
            min-width: 160px;
          }
          .thought-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .thought-divider { display: none; }
          .thought-controls { flex-direction: row; width: 100%; justify-content: space-between; }
          .thought-dots { max-width: none; }
        }

        /* Very small phones */
        @media (max-width: 420px) {
          .col-flex:first-child {
            grid-template-columns: 1fr;
          }
          .flex-card {
            flex: 1 1 100%;
          }
        }
      `}</style>
    </div>
  );
}