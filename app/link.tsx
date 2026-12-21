import type {ComponentProps} from 'react'
export default function Link({href,...props}:ComponentProps<'a'>){
 return <a {...props} href={(process.env.NEXT_PUBLIC_BASE_PATH||'')+href}/>
}
