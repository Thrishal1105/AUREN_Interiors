import * as T from 'three'
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js'
import letters from './letterforms.json'
export function signage(scene,bronze){
 const parser=new SVGLoader()
 function word(label,h,y,gap){
  const scale=h/1352
  let x=-([...label].reduce((s,c)=>s+letters[c][1]*scale,0)+gap*(label.length-1))/2
  for(const c of label){
   const [d,w]=letters[c]
   const paths=parser.parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="'+d+'"/></svg>').paths
   const shapes=paths.flatMap(p=>SVGLoader.createShapes(p))
   const g=new T.ExtrudeGeometry(shapes,{depth:.034/scale,bevelThickness:5,bevelSize:4,bevelSegments:2,curveSegments:6})
   g.scale(scale,scale,scale)
   const letter=new T.Mesh(g,bronze)
   letter.position.set(x,y,.408);letter.castShadow=true
   scene.add(letter)
   x+=w*scale+gap
  }
 }
 word('AUREN',.33,3.74,.118)
 word('INTERIORS',.096,3.51,.07)
}
