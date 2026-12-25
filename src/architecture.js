import {asset} from './detail'
import * as T from 'three'
import {workshop} from './furniture'
import {signage} from './sign'
import {finish} from './batch'
export function build(s,m){
 const {box,cyl,group,vase}=workshop(s,m)
 const b=(...a)=>box(s,...a), c=(...a)=>cyl(s,...a)
 const trim=new T.MeshStandardMaterial({color:0x423329,metalness:.65,roughness:.36})
 const bronze=new T.MeshStandardMaterial({color:0x785131,metalness:.72,roughness:.28})
 const light=m.light
 const doors=[]
 // Jointed limestone facade. Recessed bronze reveals around the opening.
 for(let j=0;j<6;j++)for(let i=-6;i<6;i++){
  if(j<3&&i>=-2&&i<2)continue
  b(m.plaster,(i+.5)*1.52,.55+j*1.1,.095,1.516,1.096,.6,.006)
 }
 signage(s,bronze)
 b(m.dark,0,3.21,.21,6.17,.12,1.05)
 b(m.brass,0,3.144,.61,6.13,.011,.032)
 for(let side of [-1,1]){
  for(let x of [1.14,3])b(trim,x*side,1.56,-.12,.082,3.13,.27,.009)
  b(m.glass,side*2.07,1.56,-.15,1.8,3.08,.019)
  b(trim,side*2.07,.057,-.13,1.84,.11,.19)
  for(let i=0;i<4;i++)b(m.wood,side*(3.15+i*.095),1.58,.43,.063,3.16,.12,.008)
  const door=group(side*.55,0)
  doors.push(door)
  box(door,m.glass,0,1.56,0,1.05,3.06,.022)
  for(let x of [-.53,.53])box(door,trim,x,1.56,0,.045,3.12,.084,.007)
  for(let y of [.06,3.07])box(door,trim,0,y,0,1.09,.09,.09)
  for(let depth of [-1,1]){
   cyl(door,m.brass,-side*.4,1.39,depth*.139,.024,1.35)
   for(let y of [.86,1.92])box(door,m.brass,-side*.4,y,depth*.074,.035,.035,.13)
  }
  door.traverse(o=>o.castShadow=false)
 }
 b(trim,0,.007,0,6,.014,.23)
 b(m.brass,0,.016,0,5.94,.004,.024)
 for(let i=-5;i<5;i++)for(let j=0;j<8;j++)b(m.stone,(i+.5)*1.52,-.068,j*1.32+.66,1.515,.127,1.316,.005)
 b(m.floor,0,-.07,-6.5,14,.14,13)
 b(m.plaster,0,4.32,-6.5,14,.24,13)

 b(m.plaster,6.94,2.1,-6.5,.12,4.2,13)
 b(m.glass,-6.93,2.1,-6.5,.016,4.2,13)
 for(let z=-.25;z>-13;z-=2.1){
  b(trim,-6.9,2.1,z,.16,4.2,.085)
  for(const x of [-4,-1.8,1.8,4]){
   c(trim,x,4.18,z,.085,.04)
   c(light,x,4.15,z,.065,.025)
  }
 }
 for(const z of [-3.5,-10.2]){
  b(m.plaster,0,4.02,z,14,.34,.62)
  for(const x of [4.85]){
   b(m.plaster,x,1.93,z,.55,3.86,.62,.035)
   b(bronze,x,.09,z,.564,.18,.635)
  }
 }
 // Lit library and deep side aisles
 b(m.plaster,0,2.06,-10.07,9.12,4.12,.2)
 for(let x=-2.35;x<2.34;x+=.154)b(m.plaster,x,2,-9.92,.122,4,.13,.008)
 b(bronze,0,2.39,-9.8,1.89,1.87,.068)
 b(m.stone,0,2.39,-9.75,1.82,1.8,.06)
 for(const sign of [-1,1]){
  // Continuous vertical joinery along the flanking walls
  for(let j=0;j<12;j++)b(m.wood,sign*6.29,1.99,-12.71+j*.094,.07,3.98,.07)
 }
 b(m.rug,0,.014,-7.63,5.55,.028,4.4,.012)
 c(m.wood,0,.35,-7.15,.41,.65)
 for(let i=0;i<52;i++){
  const a=i*Math.PI/26
  c(m.oak,.4*Math.cos(a),.35,-7.15+.4*Math.sin(a),.023,.65)
 }
 c(bronze,0,.686,-7.15,.89,.03)
 // Cut the top from one slab, avoiding the tiled wall UVs.
 const slab=m.stone.clone()
 slab.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vMapUv=vMapUv*.19+vec2(.04,.04);
   vRoughnessMapUv=vMapUv;
   vNormalMapUv=vMapUv;`)
 }
 slab.color.set(0xdecfc0)
 c(slab,0,.737,-7.15,.94,.077)
 const contact=new T.Mesh(new T.CircleGeometry(.18,48),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:'varying vec2 xy;void main(){xy=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 xy;void main(){gl_FragColor=vec4(.16,.11,.08,.58*(1.-smoothstep(.13,.50,length(xy))));}'
 }))
 contact.rotation.x=-Math.PI/2;contact.position.set(-.22,.777,-7.2);s.add(contact)
 finish(s)
 // Offline contact field also grounds furnishings on top of the rug.
 const shade=new T.Mesh(new T.PlaneGeometry(14,23),new T.MeshBasicMaterial({transparent:true,color:0x1a0d05,alphaMap:new T.TextureLoader().load(asset('contact.png')),depthWrite:false,opacity:.96}))
 shade.rotation.x=-Math.PI/2;shade.position.set(0,.032,-1.5);s.add(shade)
 return doors
}
