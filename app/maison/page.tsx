import {pageMeta,project} from '../projects'
import {Reveal} from '../motion'
import {StudyHead,StudyEnd,Recording,Excerpt} from '../study'
import {MaisonImage} from '../maison-card'

export const metadata=pageMeta('maison')

export default function Study(){
 return <article className="study maison-study">
  <StudyHead slug="maison" summary="A Table for Every Season"/>
  <Recording slug="maison"/>
    <section><h2 className="label">Window shadow</h2>
   <p>Once the next image has decoded, GSAP moves an angled mask and a soft strip of shade across the frame in 700 milliseconds. Both follow the same position so the shadow stays on the seam. A quick second selection keeps the newest request instead of replaying every intermediate season.</p>
  </section>
  <section><h2 className="label">Image registration</h2>
   <p>The mask only works if the objects under it coincide. Matching the centre of the plate alone would still let the spoon jump. The glass rim and spoon provide two more reference points. The project audit sampled six alignments within two source pixels per axis. That precision costs preparation time but lets the browser reveal a second photograph with a single moving edge.</p>
  </section>
  <section><h2 className="label">Art direction</h2>
   <p>Keep the table still and let the season change around it. The custom MAISON lettering and Bodoni Moda headlines borrow the proportions of a printed menu. Black cherry type on a flax background carries through to the dining room, where dark chairs sit against pale linen. Source Sans 3 keeps the smaller ingredient notes legible.</p>
  </section>
  <section><h2 className="label">Seasonal photography</h2>
   <p>Design and development were AI-assisted. ImageGen generated the food and interior photography for this fictional restaurant. Across four seasonal covers, the plate, glass and spoon line up so the shift from autumn pear to spring peas reads as a change at the same table.</p>
  </section>
  <Reveal><figure className="maison-pair">
   <MaisonImage view="shadow"/><MaisonImage view="spring"/>
   <figcaption>Autumn to spring. The edge of the window shadow crosses the plate before the spring menu settles into view.</figcaption>
  </figure></Reveal>

  <section><h2 className="label">Four menus, twelve dishes</h2>
   <p>Each season has three courses. Hovering over a course or moving keyboard focus to it updates the preview and its alcohol-free pairing. Each dish has its own page with ingredients, dietary notes and preparation. For the autumn dessert, the pear skins return in a verbena tea.</p>
  </section>
  <Reveal><figure><MaisonImage view="menu"/><figcaption>The autumn menu pairs the selected course with its photograph and tea.</figcaption></figure></Reveal>
  <section><h2 className="label">From ingredient to dish</h2>
   <p>Open “See the preparation” and focus moves to the comparison controls. Switching between Raw and Plated runs a shorter, 520-millisecond reveal. The pear stays in place as its edges brown and the cream and toasted buckwheat appear.</p>
  </section>
  <Reveal><figure className="maison-pair">
   <MaisonImage view="raw"/><MaisonImage view="plated"/>
   <figcaption>Two states of the roast pear preparation, captured from the dish page.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Inside the restaurant</h2>
   <p>Visitors can swipe or use arrow buttons to move from the window tables to the kitchen counter and a corner at dusk. Reservations are simulated. Visitors can choose a party size, date and time, review the details and edit their choices. The selections live only in memory. No contact details are collected and no booking is sent.</p>
  </section>
  <section><h2 className="label">A changing party size</h2>
   <p>When a party grows from four to five, the middle time slot becomes unavailable. Disabling the control alone would leave the old selection checked. Clearing it forces a new choice, and confirmation validates the details again. Editing keeps the form in memory and moves focus back to the date.</p>
  </section>
  <Excerpt slug="maison" file="src/reservation.ts">{"const busy = guests >= 5\nradios[1].disabled = busy\nif (busy) radios[1].checked = false"}</Excerpt>
  <Reveal><figure className="maison-room">
   <MaisonImage view="house"/><MaisonImage view="reserve"/>
   <figcaption>The interior gallery on desktop and the simulated reservation form on mobile.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Responsive access</h2>
   <p>Below 768 pixels the navigation collapses. Escape closes it and returns focus to the menu button. Reduced motion switches animated reveals to static states. Browsers that support View Transitions carry the photograph from menu to dish page. Other browsers follow the same link normally.</p>
  </section>
  <section><h2 className="label">Static delivery</h2>
   <p>Astro builds 19 static pages from shared TypeScript data. The site serves local AVIF images with WebP fallbacks and offers 960- and 1672-pixel covers. It defers alternate images until needed. GSAP ScrollTrigger handles one-time reveals as photographs enter the viewport.</p>
  </section>
  <section><h2 className="label">Testing &amp; deployment</h2>
   <p>The <a className="underline" href={project("maison").source+'/blob/main/QA.md'}>MAISON test report</a> records 108 passing Playwright checks across Chromium, Firefox and WebKit at four emulated widths. The checks covered keyboard focus, interrupted transitions, gallery swipes and reservation edits. GitHub Actions runs Astro checks and builds the static site for the /MAISON/ path on GitHub Pages.</p>
  </section>
  <StudyEnd slug="maison"/>
 </article>
}
