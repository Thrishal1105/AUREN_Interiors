import * as T from "three";
import { workshop } from "./furniture";
export function wing(scene, m) {
  const { box, cyl, vase } = workshop(scene, m);
  const b = (...args) => box(scene, ...args);
  const c = (...args) => cyl(scene, ...args);
  b(m.floor, -1, -0.06, -25, 18, 0.12, 22);
  b(m.plaster, -1, 4.13, -25, 18, 0.26, 22);
  b(m.plaster, 7.9, 2, -25, 0.2, 4, 22);
  b(m.plaster, -1, 2, -36, 18, 4, 0.2);
  b(m.glass, -9.9, 2, -25, 0.02, 4, 22);
  for (let z = -16; z >= -36; z -= 2) b(m.dark, -9.9, 2, z, 0.07, 4, 0.08);
  for (let z = -14; z >= -34; z -= 2) {
    b(m.wood, -9.86, 0.18, z, 0.12, 0.36, 2);
    b(m.wood, -9.86, 3.8, z, 0.12, 0.4, 2);
    c(m.brass, -3.95, 3.97, z, 0.105, 0.05);
    c(m.light, -3.95, 3.935, z, 0.09, 0.02);
  }
  // Continuous overhead rails trace the two open aisles between display islands.
  for (const x of [-7, -4.5, 0, 5.8]) {
    b(m.dark, x, 3.94, -18, 0.068, 0.095, 35.75);
    for (let z = -2; z > -36; z -= 4) {
      c(m.dark, x, 3.83, z, 0.078, 0.16);
      c(m.light, x, 3.74, z, 0.067, 0.02);
    }
  }
  for (let z = -4; z > -36; z -= 8) {
    b(m.plaster, -1, 3.85, z, 18, 0.29, 0.22);
    b(m.plaster, -9.59, 2, z, 0.54, 4, 0.48);
  }
  for (const z of [-8.65, -22.8]) {
    b(m.rug, -8.23, 0.012, z, 2.92, 0.024, 3.12);
    c(m.brass, -8.2, 0.22, z, 0.22, 0.43, 0.31);
    c(m.stone, -8.2, 0.48, z, 0.46, 0.08);
    vase(scene, -8.2, 0.52, z, 0.41);
  }
  b(m.rug, 3.6, 0.014, -16.73, 4.6, 0.028, 3.7);
  c(m.wood, 3.77, 0.23, -16.9, 0.39, 0.44, 0.54);
  c(m.stone, 3.77, 0.5, -16.9, 0.79, 0.1);
  vase(scene, 3.77, 0.55, -16.9, 0.68);
  // Portal, upholstered window bench and recessed wardrobe
  b(m.wood, -3.82, 1.9, -14, 0.21, 3.8, 0.5);

  b(m.wood, -9.54, 0.22, -15.9, 0.56, 0.44, 3);
  b(m.rug, -9.54, 0.5, -15.9, 0.59, 0.15, 3, 0.07);
  for (let i = 0; i < 6; i++) {
    b(m.wood, -3.55, 1.8, -14.45 - i * 0.29, 0.055, 3.6, 0.24);
  }
  // Private suite
  b(m.wood, -0.6, 1.39, -20, 4.35, 2.78, 0.23);
  for (let x = -2.42; x < 1.51; x += 0.61)
    b(m.oak, x, 1.39, -19.85, 0.597, 2.78, 0.06);
  b(m.light, -0.6, 1.52, -19.74, 3.68, 0.04, 0.02);
  b(m.rug, -0.6, 0.018, -18.35, 3.96, 0.036, 3.2, 0.017);
  b(m.wood, -0.6, 0.23, -18.47, 2.42, 0.34, 2.34, 0.075);
  b(m.linen, -0.6, 0.46, -18.47, 2.19, 0.23, 2.11, 0.13);
  for (let i = 0; i < 6; i++)
    b(m.rug, -2.1 + i * 0.6, 0.84, -19.61, 0.6, 1.29, 0.26, 0.11);
  // A gridded textile surface folds over three sides of the mattress.
  function cover(mat, z, depth, level) {
    const geo = new T.PlaneGeometry(3.02, depth, 94, 54);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        v = pos.getZ(i);
      const u = Math.max(0, Math.abs(x) - 1.08),
        end = Math.max(0, v - depth * 0.5 + 0.24);
      const crease =
        0.016 * Math.sin(11 * x + 2 * v) +
        0.009 * Math.cos(24 * x - 5 * v) +
        0.012 * Math.sin(v * 9 + x * 4);
      pos.setXYZ(
        i,
        x - Math.sign(x) * u * 0.58,
        crease - 0.91 * Math.hypot(u, end),
        v - end * 0.64,
      );
    }
    geo.computeVertexNormals();
    const top = new T.Mesh(geo, mat.clone());
    top.material.side = T.DoubleSide;
    top.position.set(-0.6, level, z);
    top.castShadow = top.receiveShadow = true;
    scene.add(top);
  }
  cover(m.linen, -18.09, 1.94, 0.67);
  cover(m.rug, -17.52, 0.83, 0.724);
  for (const x of [-2.08, 0.88]) {
    c(m.brass, x, 2.91, -19.08, 0.009, 2.18);
    c(m.brass, x, 1.78, -19.08, 0.147, 0.24, 0.21);
    c(m.light, x, 1.65, -19.08, 0.196, 0.028);
  }
  for (let x of [-1.15, -0.05])
    b(m.linen, x, 0.86, -19.25, 1.08, 0.64, 0.3, 0.14).rotation.x = -0.3;
  // Finish gallery perpendicular to the service library
  b(m.wood, 0.52, 1.39, -22.07, 0.22, 2.78, 3.95);
  const swatches = [m.stone, m.wood, m.linen, m.plaster, m.rug, m.oak];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const z = -21 - i * 1.06,
        y = 1.12 + j * 1.03;
      b(m.brass, 0.37, y, z, 0.07, 0.99, 0.96);
      b(swatches[i + j * 3], 0.3, y, z, 0.095, 0.94, 0.91, 0.025);
    }
  b(m.oak, 0.08, 0.55, -22, 0.78, 0.1, 3.7);
  // Recessed fluted storage behind the materials console
  b(m.plaster,2.88,2,-25.65,5.8,4,.16);
  for(let i=0;i<30;i++) b(m.oak, .16+i*.095,2,-25.5,.065,4,.12);
  b(m.brass,4.24,2.08,-25.51,1.68,1.92,.09);
  b(m.stone,4.24,2.08,-25.45,1.62,1.86,.08);
  b(m.rug, -3.67, 0.014, -27.49, 3.93, 0.028, 3.46);
  c(m.wood, -3.68, 0.26, -27.5, 0.29, 0.5, 0.43);
  c(m.stone, -3.68, 0.54, -27.5, 0.66, 0.068);
  // Workbench and samples
  b(m.oak, 3, 0.83, -28.74, 3.38, 0.095, 1.43, 0.032);
  for (let x of [1.65, 4.35]) b(m.wood, x, 0.4, -28.74, 0.22, 0.8, 1.15, 0.03);
  for (let i = 0; i < 5; i++)
    b(
      swatches[i],
      2.17 + i * 0.375,
      0.912,
      -28.64,
      0.34,
      0.063,
      0.46,
      0.012,
    ).rotation.y = -0.13;
  b(m.linen, 3.91, 0.9, -29, 0.87, 0.025, 0.6).rotation.y = 0.17;
  for (let z of [-28.2, -28.6, -29])
    b(m.wood, 5.63, 1.92, z, 0.35, 3.84, 0.394);
  // Installation wall and consultation setting
  for (let i = 0; i < 10; i++)
    b(m.wood, -5.53 + i * 0.6, 2, -35.65, 0.585, 4, 0.48);
  b(m.rug, 0.42, 0.014, -33.58, 5.24, 0.028, 3.66);
  c(m.brass, 0.34, 0.27, -33.55, 0.4, 0.48, 0.47);
  c(m.oak, 0.34, 0.54, -33.55, 0.83, 0.09);
  for (let x of [-1, 0.45, 1.9]) {
    b(m.brass, x, 2.33, -35.33, 1.28, 1.63, 0.065);
    b(m.stone, x, 2.33, -35.27, 1.22, 1.57, 0.07);
  }
  for (const [x, y, z] of [
    [-0.6, 2, -18.6],
    [-1.13, 2.87, -23.05],
    [-0.5, 2.38, -33.66],
  ]) {
    const l = new T.PointLight(0xffedda, 4, 5);
    l.position.set(x, y, z);
    scene.add(l);
  }
}
