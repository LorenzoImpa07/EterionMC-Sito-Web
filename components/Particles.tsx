"use client";

export default function Particles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${(i * 19 + 5) % 100}%`,
    delay: `${(i * 0.9) % 12}s`,
    duration: `${12 + (i % 6)}s`,
    size: 2 + (i % 3),
  }));

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? "#22c55e" : p.id % 3 === 1 ? "#22d3ee" : "#fbbf24",
          }}
        />
      ))}
    </div>
  );
}
