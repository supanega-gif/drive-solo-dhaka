// Small building blocks shared by every section.
import { count } from '../analytics'
import type { ReactNode } from 'react'
import { waLink } from '../config/site'

export const btnPrimary =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-center font-semibold text-paper transition-colors hover:bg-[#2c3d52] active:translate-y-px'
export const btnQuiet =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-ink px-6 py-3 text-center font-semibold text-ink transition-colors hover:bg-ink/5 active:translate-y-px'

/** A link that opens WhatsApp with `msg` already typed. */
export function WaLink({ msg, className, children }: { msg: string; className: string; children: ReactNode }) {
  return (
    <a href={waLink(msg)} target="_blank" rel="noopener" className={className} onClick={() => count('whatsapp-click', true)}>
      {children}
    </a>
  )
}

/** A page section with a heading. `tone` alternates the background between sections. */
export function Section({ id, title, intro, tone = 'paper', children }: { id?: string; title: string; intro?: string; tone?: 'paper' | 'mist'; children: ReactNode }) {
  return (
    <section id={id} className={tone === 'mist' ? 'bg-mist' : 'bg-paper'}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <h2 className="wide max-w-3xl text-3xl leading-tight font-extrabold sm:text-[2.6rem]">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-ink-soft">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** Dashed box shown where a real photo or video will go. */
export function Placeholder({ ratio, note }: { ratio: string; note: string }) {
  return (
    <div className={`flex ${ratio} w-full items-center justify-center rounded-xl border-2 border-dashed border-ink/30 bg-paper p-6 text-center text-sm text-ink-soft`}>
      {note}
    </div>
  )
}
