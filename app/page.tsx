import Link from "next/link";

// Temporary start page; it becomes the test-mode screen (participant ID + prototype choice) in a later step
export default function HomePage() {
  return (
    <main style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <h1 style={{ fontFamily: "var(--font-heading)", fontWeight: 400 }}>Savor</h1>
      <Link href="/a" style={{ color: "var(--color-accent)", fontWeight: 600 }}>Prototype A: Venue-first →</Link>
    </main>
  );
}
