"use client";

import Link from "next/link";

const navLinks = [
  { label: "About Me",   href: "#about" },
  { label: "Work",       href: "#work" },
  { label: "Projects",   href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0.5rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#2d283b",
      }}>
      <Link href="/" style={{
        fontFamily: "var(--font-caveat)",
        fontWeight: 700,
        fontSize: "1.75rem",
        color: "var(--pink-primary)",
        display: "flex",
        alignItems: "center",
        gap: "0.25rem",
        textDecoration: "none",
      }}>
        <span className="logo-flower">✿</span>
        DurgaSritha
      </Link>

      <ul style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="nav-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <style>{`
        .logo-flower {
          font-size: 1.25rem;
          animation: wiggle 2s ease-in-out infinite;
          display: inline-block;
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50%       { transform: rotate(5deg); }
        }
        .nav-link {
          color: rgba(255, 255, 255);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
          padding: 0.25rem 0;
        }
        .nav-link:hover { color: var(--pink-primary); }
        @media (max-width: 600px) {
          nav ul { display: none !important; }
          nav { padding: 1rem 1.5rem !important; }
        }
      `}</style>
    </nav>
  );
}
