import Link from '../link'
import {Reveal} from '../motion'
import {Screen, demo, source} from '../forma-card'

export const metadata = {title:'FORMA — Architecture in Sequence'}

export default function Forma(){
 return <article className="study forma-study">
  <Link href="/#work">← Selected work</Link>
  <h1>FORMA<span>.</span></h1>
  <div className="label demo">Independent concept project</div>
  <p>Five imagined buildings, one fictional studio. How do you let visitors linger on a view without losing their place in the collection?</p>
  <div className="flex gap-8 my-8"><a href={demo}>Live demo ↗</a><a href={source}>Source ↗</a></div>
  <Screen view="home"/>
  <section><h2 className="label">Art direction</h2>
   <p>The homepage borrows its composition from an architecture journal cover. The roofline cuts across the screen, leaving a dark corner for the title. In the archive, the same image sits on warm white paper beside a smaller view, so visitors can compare buildings at a glance.</p>
  </section>
  <Reveal><figure><Screen view="archive"/><figcaption>Project archive with category filters and a choice of gallery or list.</figcaption></figure></Reveal>
  <section><h2 className="label">Architectural imagery</h2>
   <p>ImageGen generated the architectural views. The Casa Calma cover established the pale limestone, low camera angle and afternoon shadows for the next image study. Paired views were split, trimmed and exported as responsive WebP files. These are visual concepts, not photographs of completed buildings. <a className="action" href={source+'/blob/main/IMAGEGEN.md'}>Image prompts ↗</a></p>
  </section>
  <section><h2 className="label">Gallery &amp; transitions</h2>
   <p>On desktop, ScrollTrigger maps vertical scrolling to a horizontal sequence of buildings. Lenis smooths the scroll and keeps ScrollTrigger in sync. When a visitor opens a project, GSAP Flip fits a copy of the selected image to the new page’s cover. The image stays in view as the layout changes around it.</p>
  </section>
  <Reveal><figure className="forma-pair">
   <Screen view="project"/><Screen view="mobile"/>
   <figcaption>Villa Serra on desktop and the Casa Calma gallery on a phone.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Touch &amp; accessibility</h2>
   <p>On phones, a tighter crop leaves room for the title and controls. Visitors can swipe between covers or use the arrow keys. Small screens and reduced-motion settings use native scroll snapping for the sequence. After navigation, focus moves to the new page’s main content.</p>
  </section>
  <section><h2 className="label">Development</h2>
   <p>Development was AI-assisted. The site uses Next.js, React, TypeScript and Tailwind CSS. Nine static routes serve the studio, archive and project pages. Playwright tests cover navigation and responsive layouts.</p>
  </section>
  <Link className="next" href="/#work">All selected work ↑</Link>
 </article>
}
