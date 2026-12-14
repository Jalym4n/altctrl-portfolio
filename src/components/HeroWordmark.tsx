/** Split-letter wordmark: letters rise in on load, then drift apart at different speeds on scroll. */
export default function HeroWordmark({ text }: { text: string }) {
  return (
    <h1 className="hero-wordmark" aria-label={text}>
      {Array.from(text).map((char, i) => (
        <span key={i} aria-hidden="true" className="hero-letter" style={{ "--i": i, "--drift": ((i * 37) % 7) - 3 } as React.CSSProperties}>
          {char === " " ? " " : char}
        </span>
      ))}
      <span className="hero-arrow text-primary" aria-hidden="true">↗</span>
    </h1>
  );
}
