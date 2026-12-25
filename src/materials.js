import * as T from "three";
import {asset} from './detail'
export function materials(draw,detail) {
  const standard = (color, options) =>
    new T.MeshStandardMaterial({ color, ...options });
  function texture(name, n) {
    const t = new T.TextureLoader().load(asset(name+'.webp'), draw);
    detail.add(t,name+'.jpg');
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(n, n);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  function linear(name, n) {
    const map = texture(name, n);
    map.colorSpace = T.NoColorSpace;
    return map;
  }
  const weave = linear("fabric_pattern_05_Rough", 4);
  const floor = texture("wood_floor_Diffuse", 3);
  const grain = texture("wood_table_001", 1),
    lime = texture("plastered_wall_02", 2);
  const noise = new T.DataTexture(
    crypto.getRandomValues(new Uint8Array(256 * 256)),
    256,
    256,
    T.RedFormat,
  );
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.repeat.set(4, 4);
  noise.needsUpdate = true;
  const cloth = (color) =>
    standard(color, { bumpMap: noise, bumpScale: 0.003 });
  const glass = standard(0xd9e6e8, {
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    roughness: 0.08,
    metalness: 0.55,
  });
  glass.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 float rim = pow(1.0-abs(dot(normal,normalize(vViewPosition))),3.);
 diffuseColor.a += rim*.48;
 outgoingLight += vec3(.35,.32,.27)*rim;
 #include <opaque_fragment>`,
    );
  };
  return {
    glass,
    weave,
    floor: standard(0xdad0c4, {
      map: floor, normalScale: new T.Vector2(.38,.38),
      normalMap: linear("wood_floor_nor_gl", 3),
      roughnessMap: linear("wood_floor_Rough", 3),
    }),
    wood: standard(0xe2d4c2, { map: grain, roughness: 0.57 }),
    oak: standard(0xfdebd6, { map: grain, roughness:.59 }),
    plaster: standard(0xfbf7ef, { map: lime, bumpMap: lime, bumpScale: 0.025 }),
    stone: standard(0xfaf8ee, {
      map: texture("marble_01_Diffuse", 1),
      normalMap: linear("marble_01_nor_gl", 1),
      roughnessMap: linear("marble_01_Rough", 1),
    }),
    dark: standard(0x29231e),
    brass: standard(0xc79956, { metalness: 0.75, roughness: 0.32 }),
    linen: cloth(0xf4dfbe),
    rust: cloth(0xa14e2d),
    rug: standard(0xc1bdb1, {
      normalMap: linear("fabric_pattern_05_nor_gl", 4),
      roughnessMap: weave,
    }),
    olive: standard(0x596337),
    light: new T.MeshBasicMaterial({ color: 0xffe6ae }),
  };
}
