/** Paragraph whose words light up in reading order as it scrolls through the viewport (CSS-driven via --progress). */
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(/\s+/);
  return (
    <p className={`scrub-text ${className}`} data-scroll style={{ "--n": words.length } as React.CSSProperties}>
      {words.map((word, i) => (
        <span key={i} className="scrub-word" style={{ "--w": i } as React.CSSProperties}>{word}{i < words.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}
