'use client'
import {motion,useReducedMotion} from 'motion/react'
export function Reveal({children}:{children:React.ReactNode}){
 const reduce=useReducedMotion()
 return <motion.div initial={false} whileInView={reduce?{}:{y:[18,0],opacity:[0.75,1]}} transition={{duration:.55,ease:[.22,1,.36,1]}} viewport={{once:true}}>{children}</motion.div>
}
