"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// ── Static data ──────────────────────────────────────────────────────────────

const CODE_LINES = [
  { prompt: "~/DurgaSrithaDongla", command: " who_am_i",                                            isOutput: false, delay: 0   },
  { prompt: ">",                   command: " Software Developer",                                  isOutput: true,  delay: 800 },
  { prompt: ">",                   command: " Backend Engineer",                                    isOutput: true,  delay: 400 },
  { prompt: ">",                   command: " Machine Learning Engineer",                           isOutput: true,  delay: 400 },
  { prompt: "~/DurgaSrithaDongla", command: " echo $PASSION",                                       isOutput: false, delay: 600 },
  { prompt: ">",                   command: ' "Building software that creates meaningful impact"',  isOutput: true,  delay: 500 },
];

const SKILLS = [
  { name: "Python",       color: "#FFE082", icon: "🐍" },
  { name: "Java",         color: "#FFB74D", icon: "☕" },
  { name: "JavaScript",   color: "#FFF176", icon: "⚡" },
  { name: "SQL",          color: "#81D4FA", icon: "🗄️" },
  { name: "C++",          color: "#90CAF9", icon: "💻" },
  { name: "TypeScript",   color: "#81D4FA", icon: "🔷" },
  { name: "MATLAB",       color: "#FFAB91", icon: "📈" },
  { name: "TensorFlow",   color: "#FFCC80", icon: "🧠" },
  { name: "PyTorch",      color: "#EF9A9A", icon: "🔥" },
  { name: "Keras",        color: "#FF8A80", icon: "🔺" },
  { name: "OpenCV",       color: "#B39DDB", icon: "👁️" },
  { name: "NumPy",        color: "#80CBC4", icon: "🔢" },
  { name: "Pandas",       color: "#C5CAE9", icon: "🐼" },
  { name: "Django",       color: "#A5D6A7", icon: "🌿" },
  { name: "Node.js",      color: "#A5D6A7", icon: "🌲" },
  { name: "Express.js",   color: "#E0E0E0", icon: "🚂" },
  { name: "React",        color: "#80DEEA", icon: "⚛️" },
  { name: "AWS",          color: "#FFE082", icon: "☁️" },
  { name: "Docker",       color: "#81D4FA", icon: "🐳" },
  { name: "Kubernetes",   color: "#90CAF9", icon: "⚙️" },
  { name: "CI/CD",        color: "#CE93D8", icon: "🔁" },
  { name: "MySQL",        color: "#80DEEA", icon: "🐬" },
  { name: "MongoDB",      color: "#C8E6C9", icon: "🍃" },
  { name: "DynamoDB",     color: "#9FA8DA", icon: "📘" },
  { name: "Redis",        color: "#EF9A9A", icon: "🟥" },
];

const PARTICLES = [
  { size: 8,  color: "#FFB3D9", left: 12, top: 23, dur: 3, delay: 0.0 },
  { size: 10, color: "#B3E5FF", left: 78, top: 45, dur: 4, delay: 0.5 },
  { size: 6,  color: "#D4B3FF", left: 34, top: 67, dur: 5, delay: 1.0 },
  { size: 9,  color: "#FFFBB3", left: 56, top: 12, dur: 3, delay: 0.3 },
  { size: 7,  color: "#B3FFD4", left: 89, top: 78, dur: 6, delay: 1.2 },
  { size: 5,  color: "#FFB3D9", left: 23, top: 89, dur: 4, delay: 0.7 },
  { size: 11, color: "#B3E5FF", left: 67, top: 34, dur: 5, delay: 1.5 },
  { size: 8,  color: "#D4B3FF", left: 45, top: 56, dur: 3, delay: 0.2 },
  { size: 6,  color: "#FFFBB3", left: 90, top: 20, dur: 4, delay: 0.9 },
  { size: 9,  color: "#B3FFD4", left: 5,  top: 50, dur: 6, delay: 1.8 },
];

const SPARKLES = [
  { top: "15%",  left:  "5%",  icon: "✨", size: "2rem",   delay: "0s"   },
  { top: "10%",  right: "10%", icon: "💖", size: "1.5rem", delay: "0.5s" },
  { bottom:"20%",left:  "3%",  icon: "⭐", size: "1.8rem", delay: "1s"   },
  { bottom:"15%",right: "5%",  icon: "🌸", size: "1.6rem", delay: "0.7s" },
];

export default function Hero() {
  const [typedText, setTypedText]               = useState("");
  const [showCursor, setShowCursor]             = useState(true);
  const [currentLine, setCurrentLine]           = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setShowCursor((p) => !p), 530);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (currentLine >= CODE_LINES.length) { setIsTypingComplete(true); return; }
    const line = CODE_LINES[currentLine];
    let charIndex = 0;
    const typeChar = () => {
      if (charIndex < line.command.length) {
        setTypedText(line.command.slice(0, charIndex + 1));
        charIndex++;
        setTimeout(typeChar, line.isOutput ? 25 : 60);
      } else {
        setTimeout(() => { setCurrentLine((p) => p + 1); setTypedText(""); }, line.delay || 300);
      }
    };
    const id = setTimeout(typeChar, currentLine === 0 ? 800 : 200);
    return () => clearTimeout(id);
  }, [currentLine]);

  return (
    <div className="hero-root">

      {/* Grid overlay */}
      <div className="hero-grid-overlay" />

      {/* Particles */}
      <div className="hero-particles">
        {PARTICLES.map((p, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${p.size}px`, height: `${p.size}px`,
            borderRadius: "50%", background: p.color,
            left: `${p.left}%`, top: `${p.top}%`,
            opacity: 0.3,
            animation: `heroFloat ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }} />
        ))}
      </div>

      {/* ── Main content row ── */}
      <div className="hero-content">

        {/* Sparkles — hidden on small screens via CSS */}
        {SPARKLES.map((s, i) => (
          <div key={i} className="hero-sparkle" style={{ ...s, fontSize: s.size, animationDelay: s.delay }}>{s.icon}</div>
        ))}

        {/* LEFT — intro text */}
        <div className="hero-left">
          <p className="hero-eyebrow">✿ Hey there, I&apos;m</p>
          <h1 className="hero-name">Durga Sritha</h1>
          <p className="hero-subtitle">Software Engineer specializing in Backend Systems and Machine Learning</p>
          <div className="hero-buttons">
            <button className="btn-primary">Download Resume ✨</button>
            <button className="btn-secondary">Say Hello 💌</button>
          </div>
        </div>

        {/* CENTER — profile image */}
        <div className="hero-image-wrap">
          <div className="hero-image-inner">
            <Image
              src="/images/Hero/Untitled_design-removebg-preview.png"
              alt="Durga Sritha"
              fill
              style={{ objectFit: "contain", objectPosition: "center bottom" }}
              priority
            />
          </div>
        </div>

        {/* RIGHT — terminal */}
        <div className="hero-right">
          <div className="terminal-card">
            <div className="terminal-header">
              <div className="terminal-dots">
                {[
                  { bg: "linear-gradient(135deg,#FF6B8A,#FF8BA7)", shadow: "rgba(255,107,138,0.5)" },
                  { bg: "linear-gradient(135deg,#FECA57,#FFE08A)", shadow: "rgba(254,202,87,0.5)"  },
                  { bg: "linear-gradient(135deg,#5FD068,#8AE98F)", shadow: "rgba(95,208,104,0.5)"  },
                ].map((dot, i) => (
                  <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: dot.bg, boxShadow: `0 0 8px ${dot.shadow}` }} />
                ))}
              </div>
              <div className="terminal-title">✿ DurgaSritha@portfolio ~ ✿</div>
            </div>
            <div className="terminal-body">
              {CODE_LINES.slice(0, currentLine).map((line, idx) => (
                <div key={idx} style={{ display: "flex", gap: 8, marginBottom: 4, animation: "fadeIn 0.3s ease-out" }}>
                  <span style={{ color: line.isOutput ? "#B3E5FF" : "#FFB3D9", fontWeight: line.isOutput ? 400 : 600 }}>{line.prompt}</span>
                  <span style={{ color: line.isOutput ? "#D4B3FF" : "#fff" }}>{line.command}</span>
                </div>
              ))}
              {currentLine < CODE_LINES.length && (
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ color: CODE_LINES[currentLine].isOutput ? "#B3E5FF" : "#FFB3D9", fontWeight: CODE_LINES[currentLine].isOutput ? 400 : 600 }}>{CODE_LINES[currentLine].prompt}</span>
                  <span style={{ color: CODE_LINES[currentLine].isOutput ? "#D4B3FF" : "#fff" }}>{typedText}</span>
                  <span style={{ color: "#FFB3D9", opacity: showCursor ? 1 : 0, fontWeight: "bold" }}>▋</span>
                </div>
              )}
              {isTypingComplete && (
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <span style={{ color: "#FFB3D9", fontWeight: 600 }}>~/DurgaSrithaDongla</span>
                  <span style={{ color: "#FFB3D9", opacity: showCursor ? 1 : 0, fontWeight: "bold" }}>▋</span>
                </div>
              )}
            </div>
          </div>
          <div className="terminal-divider">─────── ✿ ───────</div>
        </div>

      </div>

      {/* ── SKILLS DISPLAY ── */}
      <div className="skills-display">
        {SKILLS.map((skill, i) => (
          <div
            key={skill.name}
            className="skill-bubble"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="bubble-content" style={{ border: `1px solid ${skill.color}66`, color: skill.color, boxShadow: `0 0 15px ${skill.color}33` }}>
              <span className="bubble-icon">{skill.icon}</span>
              <span>{skill.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>scroll</span>
        <span>↓</span>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700;800&display=swap');

        /* ════════════════════════════════════════
           ROOT
        ════════════════════════════════════════ */
        .hero-root {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1625 0%, #2d2640 50%, #1e1a2e 100%);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          font-family: var(--font-jetbrains), 'JetBrains Mono', 'Fira Code', monospace;
        }
        .hero-grid-overlay {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(255,179,217,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,179,217,0.03) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .hero-particles {
          position: absolute; inset: 0; overflow: hidden; pointer-events: none;
        }

        /* ════════════════════════════════════════
           CONTENT ROW  —  three-column flex
        ════════════════════════════════════════ */
        .hero-content {
          position: relative;
          z-index: 10;
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
          /* clamp: shrinks gracefully from 9rem → 4rem → 2rem as viewport narrows */
          padding: clamp(4rem, 10vh, 9rem) clamp(1.5rem, 5vw, 5rem) 1.5rem;
        }

        /* Sparkles */
        .hero-sparkle {
          position: absolute;
          animation: heroSparkle 2.2s ease-in-out infinite;
          pointer-events: none;
        }
        @media (max-width: 768px) { .hero-sparkle { display: none; } }

        /* ── Left ── */
        .hero-left {
          flex: 1 1 240px;
          max-width: 460px;
          min-width: 0;
          animation: slideRight 0.9s ease-out 0.3s both;
        }
        .hero-eyebrow {
          color: rgba(255,179,217,0.8);
          font-size: clamp(0.7rem, 1.3vw, 1rem);
          margin: 0 0 0.4rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 500;
        }
        .hero-name {
          font-size: clamp(2rem, 5.5vw, 5rem);
          font-weight: 800;
          margin: 0;
          background: linear-gradient(135deg, #FFB3D9 0%, #B3E5FF 50%, #D4B3FF 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
        }
        .hero-subtitle {
          color: rgba(255,179,217,0.6);
          font-size: clamp(0.85rem, 1.6vw, 1.2rem);
          margin-top: 0.9rem;
          line-height: 1.6;
        }
        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: clamp(1.2rem, 3vw, 2.5rem);
        }
        .btn-primary {
          padding: clamp(8px, 1.2vw, 11px) clamp(14px, 2vw, 22px);
          border-radius: 50px; border: none;
          background: linear-gradient(135deg, #FFB3D9 0%, #FF8DC7 100%);
          color: #1a1625; font-weight: 600; cursor: pointer;
          font-size: clamp(0.78rem, 1.2vw, 0.95rem);
          font-family: inherit; white-space: nowrap;
          transition: opacity 0.2s;
        }
        .btn-primary:hover { opacity: 0.85; }
        .btn-secondary {
          padding: clamp(8px, 1.2vw, 11px) clamp(14px, 2vw, 22px);
          border-radius: 50px;
          border: 2px solid rgba(255,179,217,0.4);
          background: transparent; color: #FFB3D9; font-weight: 600; cursor: pointer;
          font-size: clamp(0.78rem, 1.2vw, 0.95rem);
          font-family: inherit; white-space: nowrap;
          transition: border-color 0.2s, color 0.2s;
        }
        .btn-secondary:hover { border-color: rgba(255,179,217,0.8); }

        /* ── Center image ── */
        .hero-image-wrap {
          flex: 0 1 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: heroFadeUp 0.9s ease-out 0.3s both;
        }
        .hero-image-inner {
          position: relative;
          /* Scales smoothly: 200px min → 30vw of viewport → 420px max */
          width: clamp(180px, 28vw, 420px);
          height: clamp(205px, 32vw, 480px);
        }
        /* On very small screens remove the image to reclaim space */
        @media (max-width: 480px) { .hero-image-wrap { display: none; } }

        /* ── Right terminal ── */
        .hero-right {
          flex: 1 1 240px;
          max-width: 460px;
          min-width: 0;
          animation: slideLeft 0.8s ease-out 0.2s both;
        }
        .terminal-card {
          background: linear-gradient(180deg, #2a2438 0%, #1f1b29 100%);
          border-radius: 24px;
          box-shadow:
            0 0 0 1px rgba(255,179,217,0.2),
            0 25px 50px -12px rgba(0,0,0,0.5),
            0 0 100px rgba(255,179,217,0.1),
            inset 0 1px 0 rgba(255,255,255,0.05);
          overflow: hidden;
        }
        .terminal-header {
          display: flex; align-items: center;
          padding: 12px 16px;
          background: linear-gradient(180deg, #3a3248 0%, #2e2840 100%);
          border-bottom: 1px solid rgba(255,179,217,0.1);
          gap: 10px;
        }
        .terminal-dots { display: flex; gap: 8px; flex-shrink: 0; }
        .terminal-title {
          flex: 1; text-align: center;
          color: rgba(255,179,217,0.6);
          font-size: clamp(9px, 1.2vw, 13px);
          font-weight: 500; letter-spacing: 0.5px;
        }
        /* Hide the terminal title on small viewports where it overflows */
        @media (max-width: 500px) { .terminal-title { display: none; } }

        .terminal-body {
          padding: clamp(12px, 2vw, 20px);
          min-height: clamp(140px, 18vw, 260px);
          font-size: clamp(10px, 1.2vw, 14px);
          line-height: 1.8;
          overflow-x: auto; /* allows horizontal scroll if terminal text is very wide */
        }
        .terminal-divider {
          text-align: center; margin-top: 1.2rem;
          color: rgba(255,179,217,0.4);
          font-size: 12px; letter-spacing: 2px;
        }

        /* ════════════════════════════════════════
           SKILLS DISPLAY
        ════════════════════════════════════════ */
        .skills-display {
          width: 100%;
          z-index: 10;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: clamp(16px, 2.5vw, 32px) clamp(20px, 3vw, 44px);
          padding: clamp(8px, 1.5vw, 20px) clamp(20px, 4vw, 48px) clamp(28px, 4vw, 52px);
        }
        .skill-bubble {
          animation: settledFloat 4s ease-in-out infinite;
        }
        .bubble-content {
          display: flex; align-items: center; gap: 8px;
          padding: clamp(6px, 0.8vw, 10px) clamp(10px, 1.5vw, 20px);
          border-radius: 50px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(8px);
          font-size: clamp(10px, 1.1vw, 14px);
          font-weight: 600; white-space: nowrap;
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
        .bubble-content:hover {
          background: rgba(255,255,255,0.13) !important;
          cursor: default;
        }
        .bubble-icon { font-size: clamp(14px, 1.5vw, 18px); }

        /* ════════════════════════════════════════
           SCROLL INDICATOR
        ════════════════════════════════════════ */
        .scroll-indicator {
          position: absolute;
          bottom: 1.25rem; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          color: rgba(255,179,217,0.4); font-size: 11px;
          animation: bounce 2s ease-in-out infinite;
          z-index: 20; pointer-events: none;
        }
        /* Hide when viewport is short — skills track already fills bottom */
        @media (max-height: 650px) { .scroll-indicator { display: none; } }

        /* ════════════════════════════════════════
           MOBILE STACK  (< 860px)
           Left + right stack vertically; image
           tucks between them.
        ════════════════════════════════════════ */
        @media (max-width: 860px) {
          .hero-content {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .hero-left  { max-width: 560px; width: 100%; }
          .hero-right { max-width: 560px; width: 100%; }
          .hero-buttons { justify-content: center; }
          /* Move image between left text and terminal */
          .hero-image-wrap { order: 1; }
          .hero-left        { order: 0; }
          .hero-right       { order: 2; }
        }

        /* ════════════════════════════════════════
           KEYFRAMES
        ════════════════════════════════════════ */
        @keyframes slideRight { from{opacity:0;transform:translateX(-40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideLeft  { from{opacity:0;transform:translateX(40px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes fadeIn     { from{opacity:0} to{opacity:1} }
        @keyframes bounce {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50%      { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes settledFloat {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-5px); }
        }
        @keyframes heroFloat   { 0%,100%{transform:translateY(0)}     50%{transform:translateY(-20px)} }
        @keyframes heroSparkle { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @keyframes heroFadeUp  { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }


      `}</style>
    </div>
  );
}