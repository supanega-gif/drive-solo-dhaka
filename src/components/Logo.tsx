import { site } from '../config/site'

/** "OwnWheel" wordmark: the O is a steering wheel. */
export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? '#FFFFFF' : '#1E2A3A'
  return (
    <span className="wide inline-flex items-center text-lg font-extrabold" role="img" aria-label={site.brandName}>
      <svg aria-hidden viewBox="0 0 24 24" className="mr-px size-[1.15em]">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke={ink} strokeWidth="3" />
        <path d="M3 12 Q12 8 21 12" fill="none" stroke={ink} strokeWidth="3" />
        <path d="M12 14.5 V21" stroke="#E2643B" strokeWidth="3" />
        <circle cx="12" cy="12.5" r="2.4" fill="#E2643B" />
      </svg>
      <span aria-hidden>wn<span className="text-route">Wheel</span></span>
    </span>
  )
}
