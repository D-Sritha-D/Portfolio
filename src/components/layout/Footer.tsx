export default function Footer() {
  return (
    <footer style={{
      paddingBottom: "5rem", // clear the fixed skills banner
      paddingTop: "2rem",
      textAlign: "center",
      fontSize: "0.85rem",
      color: "var(--text-soft)",
      borderTop: "2px solid var(--pink-soft)",
      background: "var(--bg-cream)",
    }}>
      <p>made with 🌸 &amp; Next.js &mdash; &copy; {new Date().getFullYear()} YourName</p>
    </footer>
  );
}
