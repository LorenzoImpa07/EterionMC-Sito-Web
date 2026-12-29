"use client";

export default function Particles() {
  // Generate a fixed set of particles for consistent SSR/CSR
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 7) % 100}%`,
    delay: `${(i * 0.7) % 12}s`,
    duration: `${10 + (i % 8)}s`,
    size: 3 + (i % 4),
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
            background:
              p.id % 3 === 0
                ? "#17DD62"
                : p.id % 3 === 1
                ? "#4AEDD9"
                : "#FCEE4B",
          }}
        />
      ))}
    </div>
  );
}
