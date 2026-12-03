// The page-change animation: a sedan races right to left, its wheels throw smoke over the screen,
// and the smoke clears to show the new page. App swaps the page at SWAP_MS, while the smoke covers it.
// Phones get a slower run (1.4s instead of 1s) with half the smoke puffs, so it stays smooth and light.
const phone = () => matchMedia('(max-width: 767px)').matches
export const timing = () => (phone() ? { swap: 700, end: 1400 } : { swap: 500, end: 1000 })

// Smoke puffs in a grid (6 x 4 on computers, 4 x 3 on phones). Each column starts just after the car's rear wheel passes it.
function makePuffs(cols: number, rows: number, speed: number) {
  return Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols, row = Math.floor(i / cols)
    return { left: `${(col * 100) / (cols - 1)}%`, top: `${(row * 100) / (rows - 1)}%`, delay: `${((cols - 1 - col) * (0.3 / (cols - 1)) + 0.04 + (row % 2) * 0.02) * speed}s`, tone: (col + row) % 3 }
  })
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 147)`}>
      <circle r="43" fill="#141C28" />
      <g className="pt-spin">
        <circle r="28" fill="#C9D6E3" />
        <circle r="24" fill="#4A5869" />
        {[0, 51, 103, 154, 206, 257, 309].map((a) => (
          <path key={a} d="M-2.6 0 L-4.3 -25.8 H4.3 L2.6 0 Z" fill="#C9D6E3" transform={`rotate(${a})`} />
        ))}
        <circle r="7" fill="#1E2A3A" />
      </g>
    </g>
  )
}

/** Mounted with a new key for each page change; it removes nothing itself, App unmounts it after 1 second. */
export function PageTransition() {
  return (
    <div className="pt-root" aria-hidden>
      <div className="pt-skid" style={{ top: 'calc(50vh + 14vw)' }} />
      <div className="pt-skid" style={{ top: 'calc(50vh + 14vw + 10px)' }} />
      {(phone() ? makePuffs(4, 3, 1.4) : makePuffs(6, 4, 1)).map((p, i) => (
        <span key={i} className={`pt-puff pt-tone${p.tone}`} style={{ left: p.left, top: p.top, animationDelay: p.delay }} />
      ))}
      <svg className="pt-car" viewBox="0 0 640 200">
        {/* the hero sedan, mirrored so it faces left */}
        <g transform="translate(640 0) scale(-1 1)">
          <path d="M10 96 Q8 78 24 75 L122 69 Q164 18 204 8 Q280 0 346 6 Q372 9 394 26 L448 70 L596 82 Q624 86 630 104 L634 140 Q634 158 620 160 L22 160 Q8 158 7 142 Z" fill="#E2643B" />
          <path d="M7 124 L633 124 L634 142 Q634 158 620 160 L22 160 Q8 158 7 142 Z" fill="#B84A26" />
          <path d="M138 69 Q170 28 206 17 L262 13 V70 Z M272 13 L340 14 Q362 16 380 32 L424 70 H272 Z" fill="#1E2A3A" />
          <path d="M267 12 V156 M134 72 Q140 92 170 100 M428 72 Q442 108 432 154 M12 100 H630" stroke="#9E3F20" strokeWidth="2.5" fill="none" />
          <rect x="6" y="82" width="30" height="22" rx="4" fill="#C0261C" />
          <rect x="604" y="90" width="26" height="16" rx="4" fill="#FFF4D6" />
          <path d="M98 160 a54 54 0 0 1 108 0 Z M466 160 a54 54 0 0 1 108 0 Z" fill="#1E2A3A" />
          <Wheel x={152} />
          <Wheel x={520} />
        </g>
      </svg>
    </div>
  )
}
