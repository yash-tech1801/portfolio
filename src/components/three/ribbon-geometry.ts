import { BufferGeometry, Color, Float32BufferAttribute, Vector3 } from "three";

export const ribbonRotation = [0.42, -0.28, -0.51] as const;

function center(t: number) {
  const radius = 1.17 + 0.31 * Math.cos(3 * t + 0.42) + 0.12 * Math.sin(t);
  return new Vector3(radius * Math.cos(t), 1.12 * radius * Math.sin(t), 0.69 * Math.sin(3 * t + 0.35));
}

export function ribbonGeometry() {
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const length = 240;
  const ring = 24;
  const steel = new Color("#c4c5ca");
  const red = new Color("#FF0000");

  for (let i = 0; i <= length; i++) {
    const t = i * 2 * Math.PI / length;
    const point = center(t);
    const tangent = center(t + 0.001).sub(center(t - 0.001)).normalize();
    const radial = new Vector3(Math.cos(t), Math.sin(t), 0);
    radial.addScaledVector(tangent, -radial.dot(tangent)).normalize();
    const normal = new Vector3().crossVectors(tangent, radial);
    const twist = 1.5 * t + 0.7 + 0.30 * Math.sin(3 * t);
    const wide = radial.clone().multiplyScalar(Math.cos(twist)).addScaledVector(normal, Math.sin(twist));
    const thin = radial.clone().multiplyScalar(-Math.sin(twist)).addScaledVector(normal, Math.cos(twist));
    const width = 0.30 + 0.095 * Math.cos(3 * t - 1);

    for (let j = 0; j < ring; j++) {
      const angle = j * 2 * Math.PI / ring;
      const edge = Math.cos(angle);
      const vertex = point.clone().addScaledVector(wide, width * edge).addScaledVector(thin, 0.046 * Math.sin(angle));
      positions.push(vertex.x, vertex.y, vertex.z);
      const accent = Math.max(0, (Math.abs(edge) - 0.64) / 0.36) ** 1.7;
      const shade = steel.clone().lerp(red, accent);
      colors.push(shade.r, shade.g, shade.b);
      if (i < length) {
        const a = i * ring + j;
        const b = i * ring + (j + 1) % ring;
        indices.push(a, b, a + ring, b, b + ring, a + ring);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
