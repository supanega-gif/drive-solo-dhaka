import { useLang } from '../i18n'

const ink = '#1E2A3A'
const streets = [
  'M200 300 L200 40', // Gulshan Avenue, Gulshan 1 (south) to Gulshan 2 (north)
  'M20 96 L200 96', // Kemal Ataturk Avenue, Banani to Gulshan 2
  'M200 250 L330 250', 'M200 200 L330 200', 'M200 150 L330 150', // Gulshan residential roads
  'M245 96 L245 300', 'M290 96 L290 300',
  'M80 96 L80 300', 'M20 190 L200 190', // Banani grid
]

/** Simple drawn map of Gulshan and Banani (not to scale). The first-lesson loop draws itself once. */
export function GulshanMap() {
  const m = useLang().c.map
  return (
    <svg viewBox="0 0 400 320" role="img" aria-label={m.heroLabel} className="h-auto w-full">
      <path d="M352 30 C372 90 338 140 360 200 C378 250 350 290 366 318 L400 318 L400 30 Z" fill="#9FB6CC" />
      {streets.map((d) => (
        <path key={d} d={d} stroke={ink} strokeOpacity=".28" strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      <path d="M245 250 L290 250 L290 200 L245 200 Z" pathLength={1} className="route-draw" stroke="#E2643B" strokeWidth="5" fill="none" strokeLinejoin="round" />
      <circle cx="200" cy="96" r="9" fill="#fff" stroke={ink} strokeWidth="5" />
      <circle cx="200" cy="250" r="9" fill="#fff" stroke={ink} strokeWidth="5" />
      <rect x="258" y="216" width="16" height="16" rx="2" fill={ink} />
      <g fill={ink} fontSize="13" fontWeight="600">
        <text x="212" y="88">{m.g2}</text>
        <text x="212" y="276">{m.g1}</text>
        <text x="24" y="86">{m.banani}</text>
        <text x="194" y="200" transform="rotate(-90 194 200)" fontSize="11" fontWeight="500">{m.gAve}</text>
        <text x="90" y="114" fontSize="11" fontWeight="500">{m.kAve}</text>
        <text x="300" y="228" fontSize="11" fontWeight="500">{m.gate}</text>
        <text x="392" y="22" fontSize="11" fontWeight="500" textAnchor="end">{m.lake}</text>
      </g>
    </svg>
  )
}
