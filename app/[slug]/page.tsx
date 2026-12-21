import Link from '../link'
import {projects,asset} from '../projects'
import {Reveal} from '../motion'
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
export default async function Study({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const p=projects.find(x=>x.slug===slug)!
 const other=projects.find(x=>x!==p)!
 return <article className="study"><Link href="/#work">← Selected work</Link>
 <h1>{p.name}<span>.</span></h1><div className="label demo">Independent demo product</div><p>{p.summary}</p>
 <div className="flex gap-8 my-8"><a href={'https://fbzalimovk2-star.github.io/'+p.name+'/'}>Live demo ↗</a><a href={'https://github.com/fbzalimovk2-star/'+p.name}>Source ↗</a></div>
 <div className={'frame '+slug}><img src={asset(p.image)} alt={p.alt}/></div>
 {['Features','Architecture','Tech stack'].map((title,i)=><section key={title}><h2 className="label">{title}</h2><p>{[p.features,p.architecture,p.stack][i]}</p></section>)}
 <Reveal><figure><a href={asset(p.detail)}><img src={asset(p.detail)} alt={p.caption}/></a><figcaption>{p.caption}</figcaption></figure></Reveal>
 <Link className="next" href={'/'+other.slug+'/'}>Next — {other.name} ↗</Link></article>
}
