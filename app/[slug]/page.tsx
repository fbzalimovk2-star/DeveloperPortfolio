import {project,pageMeta} from '../projects'
import {Shot,StudyHead,StudyEnd,Excerpt} from '../study'
import {Reveal} from '../motion'

type Page = {params:Promise<{slug:string}>}
export function generateStaticParams(){return [{slug:'velora'},{slug:'nexora'}]}
export async function generateMetadata({params}:Page){return pageMeta((await params).slug)}

function Nexora(){
 return <>
  <section><h2 className="label">From chart to events</h2>
   <p>Focus the revenue chart and use the arrow keys to move between dates. Enter opens the selected period’s activity. The chart and the panel share a data point, so a keyboard user can inspect the same renewals that explain a peak on the line.</p>
  </section>
  <Reveal><figure className="flow-pair">
   <Shot name="flows/point" alt="Keyboard focus on November 19 in the revenue chart"/>
   <Shot name="flows/detail" alt="November 19 activity panel showing the subscription renewals behind that point"/>
   <figcaption>The same fictional day in the chart and the activity panel. Open either image for detail.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">Workspace boundaries</h2>
   <p>Seven views share a workspace through React context. The repository checks the workspace ID before applying a command, so an edit started in one company cannot silently land in another after a switch. A successful change advances the revision. The browser demo saves state in localStorage and synchronizes tabs.</p>
  </section>
  <section><h2 className="label">Revenue and churn</h2>
   <p>Monthly recurring revenue is a snapshot of active plans at the end of the range. Billed revenue adds transactions across the range. Churn asks a third question. Of the customers active just before the start, how many are inactive at the end? A customer who leaves and returns within the period is still active at the cutoff.</p>
  </section>
  <Excerpt slug="nexora" file="app/data.ts">{"const opening = snapshot(s - 1, customers);\nconst losses = customers.filter(\n  (c) => active(c, s - 1) && !active(accounts[c.id], e),\n).length;\nconst churn = (losses / (opening.active || 1)) * 100;"}</Excerpt>
  <section><h2 className="label">The time boundary</h2>
   <p>The demo replays workspace changes when the range includes today. Earlier ranges use seeded history. This keeps historical reports stable while the demo is edited. With no opening customers, there are no losses, and the fallback denominator avoids division by zero.</p>
  </section>
  <Reveal><figure><Shot name="analytics" alt="Analytics in light mode with recurring revenue changes and retention cohorts"/><figcaption>Retention cohorts and monthly recurring revenue in the analytics view.</figcaption></figure></Reveal>
  <section><h2 className="label">Implementation</h2>
   <p>Next.js, TypeScript, Tailwind CSS and Recharts power the interface. The public role switcher previews permissions locally. The <a href="https://github.com/fbzalimovk2-star/NEXORA/blob/main/docs/supabase.md">optional Supabase setup</a> adds authentication, workspace membership and PostgreSQL row-level security.</p>
  </section>
 </>
}

function Velora(){
 return <>
  <section><h2 className="label">One order, two totals</h2>
   <p>In demo order VL-1048, the shopper sees a bag and earrings totalling $446. The Aveline seller sees only the $348 bag. Both views use the same order reference. A shipment includes only the lines belonging to the seller’s catalog.</p>
  </section>
  <Reveal><figure className="flow-pair">
   <Shot name="flows/customer" alt="Order VL-1048 showing a bag for $348 and earrings for $98"/>
   <Shot name="flows/shipment" alt="Aveline orders with only the $348 bag in shipment VL-1048"/>
   <figcaption>Customer timeline and seller queue for the same fictional order. Both show the shipment in transit.</figcaption>
  </figure></Reveal>
  <section><h2 className="label">A shared snapshot</h2>
   <p>The storefront and seller views read from a shared React context. Checkout creates the order, calculates the next shop state and saves the new order history together with the emptied bag. When the seller advances a shipment, the matching customer order changes in the same saved snapshot.</p>
  </section>
  <section><h2 className="label">When stock changes</h2>
   <p>An item can sell out between selection and checkout. The demo checks the requested variant against a copy of the shop. If any line fails, the copy is discarded. Earlier stock deductions never reach the saved shop, and the customer keeps the bag for another attempt.</p>
  </section>
  <Excerpt slug="velora" file="app/demo.ts">{"if (!v || l.quantity > v.stock) throw Error(\"Unavailable\");\nv.stock -= l.quantity;\nitem.revision++;"}</Excerpt>
  <Reveal><figure><Shot name="seller" alt="Aveline seller dashboard with order counts and low stock"/><figcaption>Inventory and fulfillment in the seller workspace.</figcaption></figure></Reveal>
  <section><h2 className="label">Deployment trade-off</h2>
   <p>Next.js, TypeScript, Tailwind CSS and Motion support both views. Browser storage lets one visitor try both roles without registration. A different device will not see those edits. The <a href="https://github.com/fbzalimovk2-star/VELORA/tree/main/supabase">optional server setup</a> handles seller membership and database pricing separately from the public simulation.</p>
  </section>
 </>
}

export default async function Study({params}:Page){
 const {slug}=await params
 const p=project(slug)
 return <article className="study">
  <StudyHead slug={slug} summary={p.summary}/>
  <div className={'frame '+slug}><Shot name={p.image} alt={p.alt} lead/></div>
  {slug==='velora'?<Velora/>:<Nexora/>}
  <StudyEnd slug={slug}/>
 </article>
}
