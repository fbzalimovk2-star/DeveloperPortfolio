import {projects,site} from './projects'
export const dynamic='force-static'
export default function sitemap(){return [{url:site},...projects.map(p=>({url:site+p.slug+'/'}))]}
