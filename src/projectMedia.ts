import nave from './assets/fracxa/nave.webp'
import supervision from './assets/fracxa/supervision.webp'
import ejecucion from './assets/fracxa/ejecucion.webp'
import plano from './assets/fracxa/plano.webp'
import modelo from './assets/fracxa/modelo.webp'
import planeacion from './assets/fracxa/planeacion.webp'
import topografia from './assets/fracxa/topografia.webp'
import calle from './assets/fracxa/calle.webp'
import type { MediaId } from './projectDemo'
export const media:Record<MediaId,{src:string;name:string}> = {
  nave:{src:nave,name:'Nave · conceptual'}, supervision:{src:supervision,name:'Supervisión · conceptual'},
  ejecucion:{src:ejecucion,name:'Ejecución · conceptual'}, plano:{src:plano,name:'Plano · conceptual'},
  modelo:{src:modelo,name:'Modelo · conceptual'}, planeacion:{src:planeacion,name:'Planeación · conceptual'},
  topografia:{src:topografia,name:'Topografía · conceptual'}, calle:{src:calle,name:'Calle · conceptual'},
}
