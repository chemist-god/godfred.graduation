/** Deterministic star field + drifting "code constellations" (same output on server and client). */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const GLYPHS = ["</>", "{ }", "01", "λ", "=>", "#", "∑", "&&", "[ ]", "()", "∞", "fn"];

export default function Starfield() {
  const r = rng(20260);
  const stars = Array.from({ length: 90 }, (_, i) => ({
    left: r() * 100, top: r() * 100, size: r() * 2 + 0.6, delay: r() * 6, key: i,
  }));
  const glyphs = Array.from({ length: 14 }, (_, i) => ({
    left: r() * 92, top: r() * 92, delay: r() * -30, dur: 24 + r() * 20, g: GLYPHS[i % GLYPHS.length], key: i,
  }));
  return (
    <div className="sky" aria-hidden>
      {stars.map((s) => (
        <i key={s.key} className="star" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }} />
      ))}
      {glyphs.map((g) => (
        <span key={g.key} className="glyph" style={{ left: `${g.left}%`, top: `${g.top}%`, animationDelay: `${g.delay}s`, animationDuration: `${g.dur}s` }}>
          {g.g}
        </span>
      ))}
      <div className="aurora" />
    </div>
  );
}
