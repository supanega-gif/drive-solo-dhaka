import { site } from '../config/site'
import { useLang } from '../i18n'
import { Placeholder, Section } from '../components/ui'

/** About the mentor. Photo, video and testimonials come from site.ts; placeholders show until they exist. */
export function Mentor() {
  const m = useLang().c.mentor
  const [count, rest] = m.mentored(site.mentoredCount)
  return (
    <Section id="mentor" title={m.title}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        {site.mentorPhoto ? (
          <img src={import.meta.env.BASE_URL + site.mentorPhoto} alt={m.name} className="aspect-[4/5] w-full rounded-xl object-cover" />
        ) : (
          <Placeholder ratio="aspect-[4/5] max-h-[28rem]" note={m.photoSlot} />
        )}
        <div>
          <h3 className="wide text-3xl font-extrabold">{m.name}</h3>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">{m.bio}</p>
          <p className="mt-6 max-w-xl text-lg"><strong className="font-bold">{count}</strong>{rest}</p>
          <div className="mt-8">
            {site.videoUrl ? (
              <a href={site.videoUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-2 underline-offset-4">{m.watch}</a>
            ) : (
              <Placeholder ratio="aspect-video" note={m.videoSlot} />
            )}
          </div>
          {site.testimonials.map((t) => (
            <figure key={t.name} className="mt-8">
              <blockquote className="text-lg">"{t.quote}"</blockquote>
              <figcaption className="mt-2 text-sm text-ink-soft">{t.name}{t.detail && `, ${t.detail}`}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}
