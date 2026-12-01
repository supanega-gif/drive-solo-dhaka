import { Hero } from '../sections/Hero'
import { Comparison } from '../sections/Comparison'
import { Safety } from '../sections/Safety'
import { Mentor } from '../sections/Mentor'
import { Steps } from '../sections/Steps'
import { PackagesTeaser } from '../sections/PackagesTeaser'
import { Faq } from '../sections/Faq'

// Sections in page order. Background tones alternate: paper, mist, paper, ...
export function HomePage() {
  return (
    <>
      <Hero />
      <Comparison />
      <Safety />
      <Mentor />
      <Steps />
      <PackagesTeaser />
      <Faq />
    </>
  )
}
