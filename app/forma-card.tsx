import {Shot} from './study'

const views = {
 home: 'Casa Calma in evening light with project navigation and a strip of thumbnails',
 archive: 'FORMA project archive with category filters and an asymmetric gallery',
 project: 'Villa Serra overlooking Lake Como on the project detail page',
 mobile: 'Mobile homepage with a portrait crop of Casa Calma and carousel controls'
}

export function Screen({view}:{view:keyof typeof views}){
 return <Shot name={'forma/'+view} alt={views[view]}/>
}
