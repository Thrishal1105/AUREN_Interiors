import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {asset} from './detail'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export async function furnish(scene,detail){
 const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 const assets={
  'modern_ceiling_lamp_01.glb':[[0,2.56,-7.15,0,1.64]],
  'modern_wooden_cabinet.glb':[[-3.3,0,-9.53,0,.68],[3.3,0,-9.53,0,.68]],
  'plant.glb':[[-3.04,.005,.98,.38,2.52],[3.04,.005,.98,-.27,2.34],[-5.9,0,-2.4,.4,2.03],[3.46,0,-3.5,-.56,2.12],[-8.95,0,-14,.61,2.9],[-9,0,-32.3,.6,2.7],[4.8,0,-47,0,2.55],[4.95,0,-19,0,2.43]],
  'modern_arm_chair_01/modern_arm_chair_01.gltf':[[-1.94,.03,-6.4,2.05,1.04],[1.94,.03,-6.4,-2.05,1.04]],
  'sofa_02/sofa_02.gltf':[[0,.03,-8.95,0,.97]],
  'ceramic_vase_02.glb':[[-.22,.78,-7.2,0,.33],[3.45,.68,-9.47,1,.59]]
 }
 const extras={
  modern_wooden_cabinet: [
    [7.1, 0, -16, -1.57, 0.82, 3.05],
    [4.65, 0, -2.57, -1.57, 0.88, 2.85],
    [2.85, 0, -24.82, 0, 0.82, 3.96],
    [-3.3, 0, -34.93, 0, 0.89, 3.2],
  ],
  mid_century_lounge_chair: [
    [-8.53, 0.03, -9.66, 0.6, 1.05],
    [-8.49, 0.03, -21.77, 2.81, 1.05],
    [-4.64, 0.03, -28.26, 0.76, 1.09],
    [-2.38, 0.03, -27.98, -0.88, 1.03],
    [2.32, 0.03, -33.89, -1.27, 1.03],
    [2.65, 0, -18.6, -0.82, 1.12],
  ],
  ceramic_vase_02: [
    [4.65, 0.88, -2.57, 0, 0.57],
    [-3.68, 0.576, -27.5, 0, 0.32],
    [0.34, 0.59, -33.55, 0, 0.39],
    [2.1, 0.82, -24.82, 0, 0.51],
    [-3.3, 0.89, -34.93, 0, 0.45],
    [-2.08, 0.57, -19.04, 0, 0.26],
  ],
  side_table_01: [
    [-2.08, 0.03, -19.04, 0, 0.54],
    [0.88, 0.03, -19.04, 0, 0.54],
    [-3.1, 0, -32.93, 0.38, 0.65],
  ],
  modern_ceiling_lamp_01: [
    [3, 2, -28.75, 0, 1.94],
    [-3.66, 2.14, -27.5, 0, 1.78],
    [0.3, 2.18, -33.49, 0, 1.75],
  ],
  throw_pillows_01: [
    [-0.62, 0.62, -18.93, 0, 0.48, 1.62],
    [-2.96, 0.59, -5.36, 0.1, 0.4, 1.21],
    [0.16, 0.54, -34.95, 0, 0.41, 1.24],
  ],
};

 for(const [key,places] of Object.entries(extras)){
  const list=assets[key+'.glb']??=[]
  for(const [x,y,z,a,h] of places)if(z<-14||key==='throw_pillows_01'||x<-8)
   list.push([x,y,z-13,a,h])
 }
 assets['modern_ceiling_lamp_01.glb'].push([-2.65,2.23,-16.74,0,1.77],[2.3,2.23,-21.9,0,1.77])
 assets['ceramic_vase_02.glb'].push([-2.65,.5,-16.74,0,.27],[2.3,.845,-21.9,0,.39],[-2,1.06,-24.38,0,.41])
 assets['sofa_02/sofa_02.gltf'].push([-2.8,.03,-18.3,0,1.03],[.16,.03,-47.76,0,.99],[5.48,.03,-30.42,-1.45,1])
 assets['modern_arm_chair_01/modern_arm_chair_01.gltf'].push([-4.16,.03,-15.84,2.09,1.04],[-8.14,.03,-20.55,3.18,1],[-8.34,.03,-37.01,.33,1],[4.91,.03,-28.87,-2.25,1.08])
 const dining=assets['dining_chair_02/dining_chair_02.gltf']=[[2.6,0,-42.8,0,1.04],[3.65,0,-42.8,0,1.04]]
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3
  dining.push([2.3+1.48*Math.sin(a),0,-21.9+1.48*Math.cos(a),a+Math.PI,1.01])
 }
 // Send front-of-house geometry first, or the linked destination on deep links.
 const target=document.getElementById(location.hash.slice(1))
 const depth=target ? 9-53*[...document.querySelectorAll('section')].indexOf(target)/13 : 0
 const distance=([_,places])=>Math.min(...places.map(p=>Math.abs(p[2]-depth)))
 await Promise.all(Object.entries(assets).sort((a,b)=>distance(a)-distance(b)).map(async ([file,places])=>{
  const {scene:model}=await loader.loadAsync(asset(file.split(/[./]/)[0]+'-lite.glb'))
  const bounds=new T.Box3().setFromObject(model),center=bounds.getCenter(new T.Vector3())
  model.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=o.receiveShadow=true
   for(const map of Object.values(o.material)){
    if(map?.isTexture && map.name)detail.add(map,map.name,places.map(p=>p[2]))
   }
   if(file.startsWith('sofa')||o.material.name.includes('pillow')){
    // Keep the model's leather normal and grain, refinish in warm parchment.
    const mat=o.material
    mat.onBeforeCompile=s=>{
     s.vertexShader='varying float high;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhigh = position.y;')
     s.fragmentShader='varying float high;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     float luma=dot(diffuseColor.rgb,vec3(.27,.65,.08));
     vec3 parchment=vec3(.66,.58,.48)*clamp(pow(luma,.4)*2.7,.11,1.05);
     diffuseColor.rgb=mix(vec3(.072,.032,.016),parchment,smoothstep(.12,.19,high));
     `)
    }
    mat.customProgramCacheKey=()=>'parchment'
   }
  })
  for(const [x,y,z,a,h] of places){
   const group=new T.Group(),mesh=model.clone()
   mesh.position.set(-center.x,-bounds.min.y,-center.z)
   group.add(mesh);group.position.set(x,y,z);group.rotation.y=a
   group.scale.setScalar(h/(bounds.max.y-bounds.min.y))
   group.userData.display=true;scene.add(group)
  }
 }))
}
