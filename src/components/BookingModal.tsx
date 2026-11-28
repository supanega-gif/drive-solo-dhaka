import { useEffect, useRef, type FormEvent } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { waLink, type Tier } from '../config/site'
import { tk } from '../content/copy'
import { useLang } from '../i18n'
import { btnPrimary } from './ui'

/** Asks area, car and time (all optional), then opens WhatsApp with a pre-filled booking message. */
export function BookingModal({ tier, onClose }: { tier: Tier | null; onClose: () => void }) {
  const { lang, c } = useLang()
  const md = c.modal
  const ref = useRef<HTMLDialogElement>(null)
  // native <dialog>: Escape closes it, the page behind is inert, focus returns to the button that opened it
  useEffect(() => {
    if (tier) ref.current?.showModal()
  }, [tier])
  if (!tier) return <dialog ref={ref} onClose={onClose} />
  const pkg = c.pricing.tiers[tier.id]

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const lines = [c.wa.pkg(pkg.name, tk(lang, tier!.price), pkg.duration)]
    for (const [name, label] of [['area', c.wa.area], ['car', c.wa.car], ['time', c.wa.time]]) {
      const value = form.get(name)
      if (value) lines.push(`${label}: ${value}`)
    }
    // keep this synchronous: in-app browsers (Facebook, Instagram) block window.open after an await
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
    ref.current?.close()
  }

  const select = (name: string, label: string, options: string[]) => (
    <label className="block">
      <span className="text-sm font-medium">{label} <span className="font-normal text-ink-soft">{md.optional}</span></span>
      <select name={name} defaultValue="" className="mt-1 min-h-12 w-full rounded-md border-2 border-ink/25 bg-paper px-3 text-ink">
        <option value="">{md.none}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  )

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="modal-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-paper p-0 text-ink backdrop:bg-ink/60">
      <form onSubmit={submit} className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="text-xl font-bold">{pkg.name}</h2>
            <p className="text-ink-soft">{tk(lang, tier.price)} · {pkg.duration}</p>
          </div>
          <button type="button" onClick={() => ref.current?.close()} aria-label={md.close} className="flex size-11 items-center justify-center rounded-md hover:bg-ink/5">
            <X />
          </button>
        </div>
        <p className="text-sm text-ink-soft">{md.note}</p>
        {select('area', md.area, md.areas)}
        {select('car', md.car, md.cars)}
        {select('time', md.time, md.times)}
        <button type="submit" className={`${btnPrimary} w-full`}>
          <MessageCircle className="size-5" aria-hidden /> {md.submit}
        </button>
      </form>
    </dialog>
  )
}
