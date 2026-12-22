import Link from '../link'
import {asset} from '../projects'
import {Reveal} from '../motion'

export const metadata = {title:'ATLAS — A world of words'}

export default function Atlas(){
 return <article className="study atlas-study">
  <Link href="/#work">← Selected work</Link>
  <h1>ATLAS<span>.</span></h1>
  <div className="label demo">Independent educational project</div>
  <p>A yellow umbrella connects a conversation at a London station, a listening exercise and a word to remember tomorrow.</p>
  <div className="flex gap-8 my-8">
   <a href="https://fbzalimovk2-star.github.io/ATLAS/">Live demo ↗</a>
   <a href="https://github.com/fbzalimovk2-star/ATLAS">Source ↗</a>
  </div>
  <img src={asset('atlas/library')} width="1440" height="900" alt="ATLAS bookshelf with five illustrated covers, from a yellow umbrella in London to a Japanese bookshop"/>
  <section><h2 className="label">Editorial identity</h2>
   <p>ATLAS takes its visual language from a collection of travel books. A high-contrast serif wordmark, cream pages and fine rules tie the editions together. A red bookmark identifies the selected volume. Inside, the same mark shows how far the reader has progressed through a lesson.</p>
  </section>
  <section><h2 className="label">Five editions</h2>
   <p>English, French, Spanish, German and Japanese each have a distinct cover and three illustrated A1 chapters. The English edition pairs dialogue with French translations. The other four offer English translations, with optional reading aids for Japanese.</p>
  </section>
  <Reveal><figure><img src={asset('atlas/reader')} width="1440" height="900" loading="lazy" alt="Station attendant with the lost umbrella beside a four-line English dialogue and audio waveform"/><figcaption>English, chapter 01. The object on the cover becomes the subject of the opening conversation.</figcaption></figure></Reveal>
  <section><h2 className="label">Learning by listening</h2>
   <p>After hearing “The yellow one, please,” the reader identifies the colour without the transcript. They can replay a line or reveal the text before answering. Later exercises ask them to assemble a sentence from tiles or type the original reply. The answer check follows the script, so a valid paraphrase may still need a retry.</p>
  </section>
  <section><h2 className="label">Sound &amp; motion</h2>
   <p>Measured timing cues connect each line to the recording. Selecting a line replays its segment, while the waveform lets the reader seek within the dialogue. GSAP animates the opening book. Motion carries word tiles between positions so the reader can follow each choice.</p>
  </section>
  <Reveal><figure className="atlas-pair">
   <img src={asset('atlas/exercise')} width="1440" height="900" loading="lazy" alt="Listening question with three possible umbrella colours and a Show transcript control"/>
   <img src={asset('atlas/saved')} width="390" height="844" loading="lazy" alt="Mobile vocabulary index with umbrella, its French translation parapluie and a link back to the chapter"/>
   <figcaption>The listening check on desktop and the saved word on mobile.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Progress &amp; review</h2>
   <p>Saving “umbrella” adds it to My words. Review dates are separate. “Practise again” puts a word in the due queue, while “I knew it” schedules it for tomorrow. The browser stores the current step, completed chapters, saved words and review dates in localStorage. Progress stays on that device and browser.</p>
  </section>
  <section><h2 className="label">Access &amp; layout</h2>
   <p>On a keyboard, arrow keys select a book and Enter opens it. On touch screens, readers tap a cover and then Open. Readers can slow the recording, reveal the transcript or turn on translations. Reduced motion removes the travel between positions.</p>
  </section>
  <section><h2 className="label">Production notes</h2>
   <p>Development was AI-assisted. ImageGen generated all 35 illustrations, and all dialogue and word audio uses synthesized speech. The static Next.js site serves these files directly. The text and audio have not undergone independent classroom or native-speaker review.</p>
  </section>
  <Link className="next" href="/#work">All selected work ↑</Link>
 </article>
}
