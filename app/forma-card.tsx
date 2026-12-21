import Link from './link'
import {asset} from './projects'
import {Reveal} from './motion'

export const demo = 'https://fbzalimovk2-star.github.io/FORMA/'
export const source = 'https://github.com/fbzalimovk2-star/FORMA'

const views = {
 home: 'Casa Calma in evening light with project navigation and a strip of thumbnails',
 archive: 'FORMA project archive with category filters and an asymmetric gallery',
 project: 'Villa Serra overlooking Lake Como on the project detail page',
 mobile: 'Mobile homepage with a portrait crop of Casa Calma and carousel controls'
}

export function Screen({view}:{view:keyof typeof views}) {
 const mobile = view === 'mobile'
 return <img src={asset('forma/'+view)} alt={views[view]} width={mobile?390:1440}
  height={mobile?844:900} loading={view==='home'?'eager':'lazy'}/>
}

export function FormaCard(){
 return <article className="forma-card"><Reveal>
  <div className="forma-grid">
   <Link href="/forma/" className="card">
    <div className="title"><h3>FORMA</h3><span>Architecture studio</span><b aria-hidden>↗</b></div>
    <div className="frame"><Screen view="home"/></div>
   </Link>
   <div>
    <p className="label">Independent concept project</p>
    <p className="summary">Explore five imagined buildings through a scrolling gallery, from the limestone walls of Casa Calma to the lake views at Villa Serra.</p>
    <p className="stack">Next.js · TypeScript · GSAP · Lenis</p>
    <div className="actions">
     <Link className="action" href="/forma/" aria-label="FORMA case study">Case study <span aria-hidden>→</span></Link>
     <a className="action" href={demo} aria-label="FORMA live demo">Live demo <span aria-hidden>↗</span></a>
    </div>
   </div>
  </div>
 </Reveal></article>
}
