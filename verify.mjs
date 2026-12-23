import {readFileSync,statSync} from 'node:fs'
import assert from 'node:assert/strict'
const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
const origin = 'https://portfolio.invalid'
const external = new Set()
const files = new Set()
function check(link, from) {
  const url = new URL(link, from)
  if(url.href.startsWith('https://fbzalimovk2-star.github.io/DeveloperPortfolio/')) {
    return check(base+'/'+url.pathname.slice('/DeveloperPortfolio/'.length),origin)
  }
  if (url.origin !== origin) {
    assert.equal(url.protocol, 'https:')
    external.add(url.href)
    return
  }
  assert(url.pathname.startsWith(base + '/'), link)
  let file = 'out' + decodeURIComponent(url.pathname.slice(base.length))
  if (file.endsWith('/')) file += 'index.html'
  assert(statSync(file).size, file)
  if (url.hash) assert(readFileSync(file,'utf8').includes('id="'+url.hash.slice(1)+'"'), link)
  if (files.has(file)) return
  files.add(file)
  const text = readFileSync(file,'utf8')
  if (file.endsWith('.html')) {
    for(const [,set] of text.matchAll(/srcSet="([^"]+)"/gi)){
      for(const option of set.split(',')) check(option.trim().split(/\s+/)[0],url)
    }
    for (const [,src] of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) check(src,url)
  }
  if (file.endsWith('.css')) {
    for (const [,src] of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) if (!src.startsWith('data:')) check(src,url)
  }
}
for(const route of ['/','/velora/','/nexora/','/forma/','/atlas/','/maison/']) check(base+route,origin)
for (const page of ['home','atlas','forma','maison','nexora','velora']) check(base+'/social/'+page+'.jpg',origin)
for (const item of ['/robots.txt','/sitemap.xml']) check(base+item,origin)
console.log(files.size,'local files verified', [...external])
if(process.argv.includes('--online')) for(const href of external){
  const response = await fetch(href,{signal:AbortSignal.timeout(15000)})
  console.log(response.status,href)
  assert(response.ok,href)
  await response.body?.cancel()
}


const pages = ['home','atlas','forma','maison','nexora','velora']
const titles = new Set(), descriptions = new Set()
const production = 'https://fbzalimovk2-star.github.io/DeveloperPortfolio/'
const sitemap = readFileSync('out/sitemap.xml','utf8')
for (const [i,slug] of pages.entries()) {
  const path = i ? slug+'/' : ''
  const html = readFileSync('out/'+path+'index.html','utf8')
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1]
  assert(title && desc,slug)
  titles.add(title)
  descriptions.add(desc)
  assert(html.includes('rel="canonical" href="'+production+path+'"'),slug)
  assert(html.includes('property="og:image" content="'+production+'social/'+slug+'.jpg"'),slug)
  assert(sitemap.includes('<loc>'+production+path+'</loc>'),slug)
  if(i){
    const next = pages[i+1] ? pages[i+1]+'/' : '#work'
    assert(html.match(/<nav class="study-end".*?<\/nav>/)?.[0].includes('href="'+base+'/'+next+'"'),slug)
  }
}
assert.equal(titles.size,pages.length)
assert.equal(descriptions.size,pages.length)
