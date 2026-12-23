import {MaisonCard} from './maison-card'
import {FormaCard} from './forma-card'
import Link from './link'
import {projects,asset} from './projects'
import {Reveal} from './motion'

export default function Home(){
 return <>
  <section className="hero">
   <h1><span>Building digital</span> <span>products<em>.</em></span></h1>
   <div className="intro">
    <p>I’m a web developer building storefronts, analytics tools and interactive websites with React and TypeScript.</p>
    <a className="action" href="#work">Explore the work <span aria-hidden>↓</span></a>
   </div>
  </section>
  <section id="work">
   <h2 className="label">Selected work</h2>
   <div className="grid gap-12 md:gap-[3vw] md:grid-cols-[1.16fr_1fr]">
    {projects.map((p,i)=><article key={p.slug}><Reveal>
     <Link className="card" href={'/'+p.slug+'/'}>
      <div className="title"><h3>{p.name}</h3><span>{p.category}</span><b aria-hidden>↗</b></div>
      <div className={'frame '+p.slug}><img src={asset(p.image)} alt={p.alt} width="1440" height={i?1000:944}/></div>
     </Link>
     <p className="summary">{p.summary}</p>
     <p className="stack">{p.stack.replace(' App Router','').replace(', Lucide','').replaceAll(', ',' · ')}</p>
     <div className="actions">
      <Link className="action" href={'/'+p.slug+'/'} aria-label={p.name+' case study'}>Case study <span aria-hidden>→</span></Link>
      <a className="action" href={'https://fbzalimovk2-star.github.io/'+p.name+'/'} aria-label={p.name+' live demo'}>Live demo <span aria-hidden>↗</span></a>
     </div>
    </Reveal></article>)}
    <FormaCard/>
    <article className="atlas-card"><Reveal>
     <Link className="card" href="/atlas/">
      <div className="title"><h3>ATLAS</h3><span>Language learning</span><b aria-hidden>↗</b></div>
      <div className="frame"><img src={asset('atlas/library')} alt="Five illustrated language editions on the ATLAS bookshelf" width="1440" height="900" loading="lazy"/></div>
     </Link>
     <p className="summary">Listen to illustrated conversations in five languages, rebuild sentences and save words for review.</p>
     <p className="stack">Next.js · TypeScript · GSAP · Motion</p>
     <div className="actions">
      <Link className="action" href="/atlas/" aria-label="ATLAS case study">Case study <span aria-hidden>→</span></Link>
      <a className="action" href="https://fbzalimovk2-star.github.io/ATLAS/" aria-label="ATLAS live demo">Live demo <span aria-hidden>↗</span></a>
     </div>
    </Reveal></article>
    <MaisonCard/>
   </div>
  </section>
  <section id="about">
   <h2 className="label">About</h2>
   <Reveal>
    <p>I build web apps from the database to the interface. I’m especially interested in how buyers and sellers track the same order from different screens.</p>
    <div className="notes">
     <div><h3>Frontend</h3><p>I build interfaces with React, Next.js and TypeScript, using Tailwind CSS for layout and Motion for transitions.</p></div>
     <div><h3>Backend</h3><p>I use Supabase and PostgreSQL to model data, handle authentication and manage role-based access.</p></div>
    </div>
   </Reveal>
  </section>
 </>
}
