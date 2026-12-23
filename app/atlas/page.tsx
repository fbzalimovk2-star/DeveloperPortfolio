import {pageMeta} from '../projects'
import {Reveal} from '../motion'
import {StudyHead,StudyEnd,Recording,Excerpt,Shot} from '../study'


export const metadata=pageMeta('atlas')

export default function Study(){
 return <article className="study atlas-study">
  <StudyHead slug="atlas" summary="A yellow umbrella connects a conversation at a London station, a listening exercise and a word to remember tomorrow."/>
  <Recording slug="atlas"/>
  <section><h2 className="label">Following the voice</h2>
   <p>A timer would drift when a reader changes speed or seeks. The player checks the audio element’s current time on animation frames, but updates React only after 50 milliseconds of playback or a new line boundary. That exception keeps a short line from waiting for the next scheduled redraw.</p>
  </section>
  <Excerpt slug="atlas" file="app/Reader.tsx">{"const t = a.current.currentTime;\nif (\n  Math.abs(t - previous) >= 0.05 ||\n  cue.some((x) => previous < x && x <= t)\n) {\n  previous = t;\n  setTime(t);\n}"}</Excerpt>
  <section><h2 className="label">Editorial identity</h2>
   <p>ATLAS takes its visual language from a collection of travel books. A high-contrast serif wordmark, cream pages and fine rules tie the editions together. A red bookmark identifies the selected volume. Inside, the same mark shows how far the reader has progressed through a lesson.</p>
  </section>
  <section><h2 className="label">Five editions</h2>
   <p>English, French, Spanish, German and Japanese each have a distinct cover and three illustrated A1 chapters. The English edition pairs dialogue with French translations. The other four offer English translations, with optional reading aids for Japanese.</p>
  </section>
  <Reveal><figure><Shot name="atlas/library" alt="Book covers for English, French, Spanish, German and Japanese"/><figcaption>The English cover introduces the yellow umbrella before it appears in the opening conversation.</figcaption></figure></Reveal>
  <section><h2 className="label">Learning by listening</h2>
   <p>After hearing “The yellow one, please,” the reader identifies the colour without the transcript. They can replay a line or reveal the text before answering. Later exercises ask them to assemble a sentence from tiles or type the original reply. The answer check follows the script, so a valid paraphrase may still need a retry.</p>
  </section>
  <section><h2 className="label">Sound &amp; motion</h2>
   <p>Measured timing cues connect each line to the recording. Selecting a line replays its segment, while the waveform lets the reader seek within the dialogue. GSAP animates the opening book. Motion carries word tiles between positions so the reader can follow each choice.</p>
  </section>
  <Reveal><figure className="atlas-pair">
   <Shot name="atlas/exercise" alt="Listening question with three possible umbrella colours and a Show transcript control"/>
   <Shot name="atlas/saved" alt="Mobile vocabulary index with umbrella, its French translation parapluie and a link back to the chapter"/>
   <figcaption>The listening check on desktop and the saved word on mobile.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Progress &amp; review</h2>
   <p>Saving “umbrella” adds it to My words. Review dates are separate. “Practise again” puts a word in the due queue, while “I knew it” schedules it for tomorrow. The browser stores the current step, completed chapters, saved words and review dates in localStorage. Reloading restores the step, but a half-typed reply and the playback position are temporary. There is no cross-device sync.</p>
  </section>
  <section><h2 className="label">Access &amp; layout</h2>
   <p>On a keyboard, arrow keys select a book and Enter opens it. On touch screens, readers tap a cover and then Open. Readers can slow the recording, reveal the transcript or turn on translations. Reduced motion removes the travel between positions.</p>
  </section>
  <section><h2 className="label">Production notes</h2>
   <p>The static Next.js site serves these files directly. The text and audio have not undergone independent classroom or native-speaker review.</p>
  </section>
  <StudyEnd slug="atlas"/>
 </article>
}
