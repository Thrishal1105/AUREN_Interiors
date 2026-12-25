import {Box3} from 'three'
// Hide an exhibit only when every corner projects inside one solid partition.
const walls=[[-10.07,-4.54,4.54],[-19.49,-5.35,-1.29],[-26.95,-3.43,5.52],[-38.65,.01,5.75]]
export function visibility(scene){
 const exhibits=scene.children.filter(o=>o.userData.display).map(obj=>({obj,box:new Box3().setFromObject(obj)}))
 return eye=>{
  for(const {obj,box:{min,max}} of exhibits){
   obj.visible=!walls.some(([z,left,right])=>{
    if(!((eye.z>z&&max.z<z)||(eye.z<z&&min.z>z)))return false
    for(const depth of [min.z,max.z]){
     const f=(z-eye.z)/(depth-eye.z)
     if(eye.x+(min.x-eye.x)*f<left||eye.x+(max.x-eye.x)*f>right)return false
    }
    return true
   })
  }
 }
}
