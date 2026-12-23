import type {Metadata} from 'next'
import catalog from './catalog.json'

export const projects=catalog.map(p=>({...p,name:p.slug.toUpperCase(),
 source:'https://github.com/fbzalimovk2-star/'+p.slug.toUpperCase(),
 demo:'https://fbzalimovk2-star.github.io/'+p.slug.toUpperCase()+'/'}))
export const project=(slug:string)=>projects.find(p=>p.slug===slug)!
export const prefix=process.env.NEXT_PUBLIC_BASE_PATH||''
export const asset=(name:string)=>prefix+'/'+name+'.webp'
export const site='https://fbzalimovk2-star.github.io/DeveloperPortfolio/'
export const identity=process.env.NEXT_PUBLIC_DEVELOPER_NAME?.trim()||'Portfolio'
export function pageMeta(slug='home'):Metadata{
 const p=projects.find(item=>item.slug===slug)
 const title=p?p.name+' — '+p.title+' | '+identity:identity+' — Frontend & creative development'
 const description=p?.summary||'Five independent projects exploring interface design, browser animation and application state, from illustrated language lessons to commerce.'
 const url=site+(p?slug+'/':'')
 const images=[{url:site+'social/'+slug+'.jpg',width:1200,height:630,alt:title}]
 return {title,description,alternates:{canonical:url},icons:{icon:prefix+'/mark.svg'},
  openGraph:{type:'website',title,description,url,images},
  twitter:{card:'summary_large_image',title,description,images}}
}
