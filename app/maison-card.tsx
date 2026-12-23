import {Shot} from './study'

const views = {
 home: 'Autumn homepage with a roast pear in a pool of window light',
 shadow: 'Angled window shadow passing over the pear as spring peas appear on the same plate',
 spring: 'Spring homepage with fresh peas, mint and a pale green drink',
 menu: 'Three-course autumn menu with the roast pear selected and its tea pairing shown',
 raw: 'Raw pear half in the preparation view',
 plated: 'Roasted pear with cultured cream and toasted buckwheat in the same position',
 house: 'Window tables with white linen and rust-coloured chairs in the interior gallery',
 reserve: 'Mobile reservation simulator with guest, date and time controls and a simulation notice'
}

export function MaisonImage({view}:{view:keyof typeof views}){
 return <Shot name={'maison/'+view} alt={views[view]}/>
}
