import Link from './link'
import {projects,project,prefix,asset} from './projects'

export function Shot({name,alt,lead=false,card=false}:{name:string,alt:string,lead?:boolean,card?:boolean}){
 const phone=['atlas/saved','forma/mobile','maison/reserve'].includes(name)
 const crop=name==='flows/customer'
 const height=crop?665:name.startsWith('flows/')?944:['storefront','seller'].includes(name)?944:['overview','analytics'].includes(name)?1000:900
 const paired=name.startsWith('flows/') || ['maison/shadow','maison/spring','maison/raw','maison/plated'].includes(name)
 const inset=['overview','analytics','storefront','seller','forma/archive','atlas/library'].includes(name)
 const sizes=card?'(max-width:767px) 80vw, 42vw':
  '(max-width:767px) 91vw, '+(paired?'45vw':inset?'73vw':'90vw')
 const variants=[480,768,1080].map(w=>asset('variants/'+name.replace('/','-')+'-'+w)+' '+w+'w')
 const image=<img alt={alt} width={phone?390:crop?828:1440} height={phone?844:height}
  loading={lead?'eager':'lazy'} decoding="async"
  srcSet={phone||crop?undefined:[...variants,asset(name)+' 1440w'].join(', ')}
  sizes={phone||crop?undefined:sizes}
  src={asset(name)}/>
 return card?image:<a className="zoom" href={asset(name)} aria-label={'View full size — '+alt}>{image}</a>
}

export function StudyHead({slug,summary}:{slug:string,summary:string}){
 const p=project(slug)
 return <>
  <Link href={'/#'+slug}>← Selected work</Link>
  <h1>{p.name}<span>.</span></h1>
  <div className="label demo">{p.kind}</div>
  <p>{summary}</p>
  <div className="study-links"><a href={p.demo}>Live demo ↗</a><a href={p.source}>Source ↗</a></div>
  <aside className="credit"><strong>Production</strong> {p.credits}</aside>
 </>
}

export function StudyEnd({slug}:{slug:string}){
 const next=projects[projects.findIndex(p=>p.slug===slug)+1]
 return <nav className="study-end" aria-label="Case studies">
  <Link href="/#work" className={next?'':'next'}>All selected work ↑</Link>
  {next&&<Link className="next" href={'/'+next.slug+'/'}>Next — {next.name} →</Link>}
 </nav>
}

export function Recording({slug}:{slug:string}){
 const p=project(slug)
 const src=prefix+'/motion/'+slug
 return <figure className="recording">
  <video controls playsInline preload="none" width="1024" height="640" poster={src+'.webp'}
   aria-label={p.name+' interaction recording'} aria-describedby="video-summary">
   <source src={src+'.mp4'} type="video/mp4"/>
   <source src={src+'.webm'} type="video/webm"/>
  </video>
  <figcaption id="video-summary"><b>Silent browser recording.</b> {p.clip} <a href={src+'.mp4'}>Open MP4 ↗</a></figcaption>
 </figure>
}

export function Excerpt({slug,file,children}:{slug:string,file:string,children:string}){
 return <figure className="excerpt">
  <pre><code>{children}</code></pre>
  <figcaption><a href={project(slug).source+'/blob/main/'+file}>{file} ↗</a></figcaption>
 </figure>
}
