import {asset} from './detail'
import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
export async function light(scene,renderer){
 const sky=await new HDRLoader().loadAsync(asset('garden.hdr'))
 sky.mapping=T.EquirectangularReflectionMapping
 scene.background=scene.environment=sky
 scene.backgroundIntensity=1.35;scene.backgroundBlurriness=.028
 scene.environmentIntensity=.68
 scene.backgroundRotation.y=scene.environmentRotation.y=1.5
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04
 const sun=new T.DirectionalLight(0xfff5e5,3.05)
 sun.position.set(-39,28,12);sun.target.position.set(0,0,-22)
 sun.castShadow=true
 const size=innerWidth<=760?2048:4096
 sun.shadow.mapSize.set(size,size)
 Object.assign(sun.shadow.camera,{left:-28,right:28,top:16,bottom:-16,near:.1,far:98})
 sun.shadow.normalBias=.008;sun.shadow.bias=-.00012
 sun.shadow.radius=2.5
 scene.add(sun,sun.target,new T.HemisphereLight(0xeaf1ff,0xe5d5be,.88))
 for(const x of [-2.05,2.05]){
  const lamp=new T.PointLight(0xffe2bf,4,4.5)
  lamp.position.set(x*1.54,2.7,-8.76);scene.add(lamp)
 }
 const key=new T.PointLight(0xffefde,4.8,5.5)
 key.position.set(0,2.42,-7.14);scene.add(key)
}
