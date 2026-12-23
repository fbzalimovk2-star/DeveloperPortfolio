import {Shot} from './study'
import Link from './link'
import {projects,pageMeta} from './projects'
import {Reveal} from './motion'

export const metadata=pageMeta()

export default function Home(){
 return <>
  <section className="hero">
   <h1><span>Building digital</span> <span>products<em>.</em></span></h1>
   <div className="intro">
    <p>I’m an independent frontend and creative developer. I combine visual design, code and motion to build interactive experiences.</p>
    <a className="action" href="#work">Explore the work <span aria-hidden>↓</span></a>
   </div>
  </section>
  <section id="work">
   <h2 className="label">Selected work</h2>
   <div className="grid gap-12 md:gap-[3vw] md:grid-cols-[1.16fr_1fr]">
    {projects.map((p,i)=><article key={p.slug} className={p.slug+'-card'+(i===4?' feature':'')}>
     <Reveal><div className="work-item">
      <Link id={p.slug} className="card" href={'/'+p.slug+'/'}>
       <div className="title"><h3>{p.name}</h3><span>{p.category}</span><b aria-hidden>↗</b><span className="sr-only">Case study</span></div>
       <div className="frame"><Shot name={p.image} alt="" lead={i===0} card/></div>
      </Link>
      <div>
       {i===4&&<p className="label">{p.kind}</p>}
       <p className="summary">{p.summary}</p>
       <p className="stack">{p.stack}</p>
       <div className="actions">
        <span className="action" aria-hidden>Case study <span>→</span></span>
        <a className="action" href={p.demo} aria-label={p.name+' live demo'}>Live demo <span aria-hidden>↗</span></a>
       </div>
      </div>
     </div></Reveal>
    </article>)}
   </div>
  </section>
  <section id="about">
   <h2 className="label">About</h2>
   <Reveal>
    <p>I build independent concept projects to explore how interfaces respond, from a sentence lighting up in time with speech to an order changing hands.</p>
    <div className="notes">
     <div><h3>Frontend &amp; motion</h3><p>I work with React, Next.js, Astro and TypeScript. My visual design work pairs typography and responsive layouts with GSAP and Motion.</p></div>
     <div><h3>Application state</h3><p>VELORA and NEXORA store demo data in the browser. Their repositories include optional Supabase and PostgreSQL setups for authentication and role-based access.</p></div>
    </div>
   </Reveal>
  </section>
 </>
}
