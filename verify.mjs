import {readFileSync,statSync} from 'node:fs'
import assert from 'node:assert/strict'
const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
const origin = 'https://portfolio.invalid'
const external = new Set()
const files = new Set()
function check(link, from) {
  const url = new URL(link, from)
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
    for (const [,src] of text.matchAll(/(?:href|src)="([^"]+)"/g)) check(src,url)
  }
  if (file.endsWith('.css')) {
    for (const [,src] of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) if (!src.startsWith('data:')) check(src,url)
  }
}
for(const route of ['/','/velora/','/nexora/','/forma/','/atlas/','/maison/']) check(base+route,origin)
console.log(files.size,'local files verified', [...external])
if(process.argv.includes('--online')) for(const href of external){
  const response = await fetch(href,{signal:AbortSignal.timeout(15000)})
  console.log(response.status,href)
  assert(response.ok,href)
  await response.body?.cancel()
}
