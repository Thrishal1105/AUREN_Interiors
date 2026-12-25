import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function finish(scene) {
  // Bake static meshes into material batches. Keep glazing and moving parts separate.
  scene.updateMatrixWorld();
  const batches = new Map();
  scene.traverse((o) => {
    if (!o.isMesh || o.parent !== scene || o.material.transparent) return;
    if (!batches.has(o.material)) batches.set(o.material, []);
    batches.get(o.material).push(o);
  });
  for (const [mat, objects] of batches) {
    if (objects.length < 2) continue;
    const parts = objects.map((o) => {
      const geo = o.geometry.index
        ? o.geometry.toNonIndexed()
        : o.geometry.clone();
      o.removeFromParent();
      return geo.applyMatrix4(o.matrixWorld);
    });
    const mesh = new T.Mesh(mergeGeometries(parts), mat);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
  }
}
