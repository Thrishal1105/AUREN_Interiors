import {CatmullRomCurve3,Vector3,MathUtils} from 'three'
// Two knots per chapter. Every midpoint also specifies a sight line.
const keys=[
 [2.8,1.65,9,-.35,1.97,0],[.34,1.60,2.24,0,1.52,-4.9],
 [-.27,1.57,-1.65,0,1.24,-6.5],[-4,1.53,-4.55,-5.6,1.5,-9],
 [-5.67,1.55,-8.8,-5.74,1.38,-15],[-5.57,1.49,-12.26,-3.4,1.2,-16.8],
 [-3.33,1.35,-13.51,-2.45,1.16,-17.65],[-.74,1.49,-15.29,.18,1.21,-20],
 [-.02,1.42,-18.78,2.29,1.14,-21.89],[-.8,1.48,-20.08,1.1,1.25,-23.4],
 [-2.55,1.54,-21.1,-.67,1.34,-25.1],[-4.44,1.55,-22.91,-4.96,1.4,-27.6],
 [-6.18,1.57,-25.42,-7.02,1.29,-30.4],[-6.12,1.48,-27.48,-3.66,1.22,-31.1],
 [-5.78,1.37,-29.98,-.65,1.06,-31.6],[-4.93,1.44,-31.97,-.75,1.29,-33.8],
 [-4.12,1.47,-33.78,.18,1.42,-35.06],[-3.72,1.51,-35.04,.22,1.38,-36.44],
 [-3.11,1.42,-36.65,-.48,1.22,-40.45],[-2.21,1.45,-37.29,-1.8,1.18,-41.1],
 [-1.19,1.36,-38.07,-3.65,1.04,-40.57],[-.65,1.46,-39,.22,1.19,-42.8],
 [0,1.54,-40,2.95,1.04,-41.75],[.14,1.49,-41.12,1.73,1.25,-44.25],
 [.23,1.41,-42.45,.18,1.27,-46.32],[1.09,1.38,-43.2,.29,1.24,-46.85],
 [1.53,1.32,-44.03,.23,1.16,-47.03]
]
const curve=i=>new CatmullRomCurve3(keys.map(k=>new Vector3(...k.slice(i,i+3))),false,'catmullrom',.39)
const track=curve(0),focus=curve(3)
export function pose(t){
 return {position:track.getPoint(t),target:focus.getPoint(t),opening:MathUtils.smootherstep(t*13,.26,.59)}
}
export function frame(camera,doors,t,w,h){
 const {position,target,opening}=pose(t)
 camera.position.copy(position)
 camera.lookAt(target)
 const portrait=w/h<.87
 camera.fov=portrait?65:46
 const shift=.115*(1-MathUtils.smootherstep(13*t,0,.5))+.078*MathUtils.smootherstep(13*t,.64,1)
 camera.setViewOffset(w,h,portrait?0:w*shift,portrait?h*.112:0,w,h)
 doors.forEach((d,i)=>d.position.x=(i?1:-1)*(.55+opening*1.13))
}
