import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function workshop(scene, m) {
  const cache = new Map();
  function put(parent, geo, mat, x, y, z) {
    const obj = new T.Mesh(geo, mat);
    obj.position.set(x, y, z);
    obj.receiveShadow = true;
    obj.castShadow = !mat.transparent;
    parent.add(obj);
    return obj;
  }
  function box(parent, mat, x, y, z, w, h, d, r = 0) {
    const key = [w, h, d, r].join();
    if (!cache.has(key))
      cache.set(
        key,
        r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      );
    return put(parent, cache.get(key), mat, x, y, z);
  }
  const cyl = (p, mat, x, y, z, r, h, b = r) =>
    put(p, new T.CylinderGeometry(r, b, h, 40), mat, x, y, z);
  function group(x, z, a = 0) {
    const g = new T.Group();
    scene.add(g);
    g.position.set(x, 0, z);
    g.rotation.y = a;
    return g;
  }
  function vase(p, x, y, z, s) {
    const points = [
      [0, 0],
      [0.24, 0],
      [0.32, 0.2],
      [0.26, 0.4],
      [0.1, 0.55],
      [0.09, 0.71],
      [0.06, 0.71],
      [0.06, 0.5],
    ].map(([r, h]) => new T.Vector2(r * s, h * s));
    put(p, new T.LatheGeometry(points, 36), m.dark, x, y, z);
  }
  function pendant(x, y, z, r) {
    cyl(scene, m.dark, x, (4 + y) / 2, z, 0.009, 4 - y);
    cyl(scene, m.brass, x, y + 0.09, z, r * 0.96, 0.2, r);
    cyl(scene, m.light, x, y - 0.02, z, r * 0.98, 0.023);
    const l = new T.PointLight(0xffcd90, 6, 4);
    l.position.set(x, y - 0.13, z);
    scene.add(l);
  }
  return { box, cyl, group, vase, pendant };
}
