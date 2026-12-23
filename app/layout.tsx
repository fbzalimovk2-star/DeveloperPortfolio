import '@fontsource-variable/manrope/index.css'
import './style.css'
import Link from './link'
const publicName = process.env.NEXT_PUBLIC_DEVELOPER_NAME?.trim() || 'Portfolio'
export const metadata={title:publicName + ' — Selected work',description:'Explore VELORA, NEXORA, FORMA, ATLAS and MAISON, five independent web projects.'}
export default function Layout({children}:{children:React.ReactNode}){
 const contact=process.env.NEXT_PUBLIC_CONTACT_URL
 return <html lang="en"><body>
 <a className="skip" href="#main">Skip to content</a>
 <header className="flex justify-between items-center">
 <Link className="brand flex items-center" href="/"><span className="mark" aria-hidden/>{publicName}</Link>
 <nav className="flex gap-5 md:gap-10"><Link href="/#work">Work</Link><Link href="/#about">About</Link>{contact&&<a href="#contact">Contact ↘</a>}</nav>
 </header>
 <main id="main">{children}</main>
 <footer id="contact">
  <div className="brand flex items-center"><span className="mark" aria-hidden/>{publicName}</div>
  <div className="sources">
   <a href="https://github.com/fbzalimovk2-star">GitHub ↗</a>
   <a href="https://github.com/fbzalimovk2-star/VELORA">VELORA source ↗</a>
   <a href="https://github.com/fbzalimovk2-star/NEXORA">NEXORA source ↗</a>
   {contact&&<a href={contact}>Contact ↗</a>}
  </div>
  <a href="#main">Back to top ↑</a>
 </footer>
 </body></html>
}
