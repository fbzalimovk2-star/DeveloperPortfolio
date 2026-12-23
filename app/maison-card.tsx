import Link from './link'
import {asset} from './projects'
import {Reveal} from './motion'

export const maisonDemo = 'https://fbzalimovk2-star.github.io/MAISON/'
export const maisonSource = 'https://github.com/fbzalimovk2-star/MAISON'

const views = {
 home: 'Autumn homepage with a roast pear in a pool of window light',
 shadow: 'Angled window shadow passing over the pear as spring peas appear on the same plate',
 spring: 'Spring homepage with fresh peas, mint and a pale green drink',
 menu: 'Three-course autumn menu with the roast pear selected and its tea pairing shown',
 raw: 'Raw pear half in the preparation view',
 plated: 'Roasted pear with cultured cream and toasted buckwheat in the same position',
 house: 'Window tables with white linen and rust-coloured chairs in the interior gallery',
 reserve: 'Mobile reservation simulator with guest, date and time controls and a simulation notice'
}

export function MaisonImage({view,priority=false}:{view:keyof typeof views,priority?:boolean}){
 const phone = view === 'reserve'
 return <img src={asset('maison/'+view)} alt={views[view]} width={phone?390:1440}
  height={phone?844:900} loading={priority?'eager':'lazy'}/>
}

export function MaisonCard(){
 return <article className="maison-card"><Reveal>
  <div className="maison-row">
   <Link href="/maison/" className="card">
    <div className="title"><h3>MAISON</h3><span>Restaurant concept</span><b aria-hidden>↗</b></div>
    <div className="frame"><MaisonImage view="home"/></div>
   </Link>
   <div>
    <p className="label">Independent concept project</p>
    <p className="maison-title">A Table for Every Season</p>
    <p className="summary">Follow a moving window shadow through four menus and see how twelve dishes change from raw ingredients to finished plates.</p>
    <p className="stack">Astro · TypeScript · GSAP · Playwright</p>
    <div className="actions">
     <Link className="action" href="/maison/" aria-label="MAISON case study">Case study <span aria-hidden>→</span></Link>
     <a className="action" href={maisonDemo} aria-label="MAISON live demo">Live demo <span aria-hidden>↗</span></a>
    </div>
   </div>
  </div>
 </Reveal></article>
}
