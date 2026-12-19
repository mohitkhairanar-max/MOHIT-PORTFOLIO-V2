import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import {
  BufferGeometry,
  Float32BufferAttribute,
  TextureLoader,
  SRGBColorSpace,
  DoubleSide,
} from "three";
import { useMemo } from "react";
import { points, tri } from "./surface.json";
type Props = { target: { current: { x: number; y: number } } };
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lower = [
  7, 163, 144, 145, 153, 154, 155, 249, 390, 373, 374, 380, 381, 382,
];
const upper = [
  246, 161, 160, 159, 158, 157, 173, 466, 388, 387, 386, 385, 384, 398,
];
function Surface({ target }: Props) {
  const map = useLoader(TextureLoader, "./mohit.jpg");
  map.colorSpace = SRGBColorSpace;
  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    g.setIndex(tri);
    g.setAttribute(
      "position",
      new Float32BufferAttribute(
        points.flatMap(([x, y, z]) => [x - 0.5, 0.5 - y, -z]),
        3,
      ),
    );
    g.setAttribute(
      "uv",
      new Float32BufferAttribute(
        points.flatMap(([x, y]) => [x, 1 - y]),
        2,
      ),
    );
    return g;
  }, []);
  useFrame(({ clock, viewport }) => {
    const time = clock.elapsedTime,
      pos = geometry.attributes.position;
    const blink = still
      ? 0
      : Math.pow(Math.max(0, Math.cos(time * 1.42 + 1.5)), 270);
    const { x, y } = target.current;
    points.forEach(([a, b, z], i) => {
      const depth = Math.max(0, 0.016 - z);
      const edge = Math.max(
        0,
        1 - Math.pow((a - 0.499) / 0.168, 2) - Math.pow((b - 0.404) / 0.165, 2),
      );
      const up = upper.indexOf(i),
        down = lower.indexOf(i);
      const lid =
        up >= 0
          ? (points[lower[up]][1] - b) * 0.8
          : down >= 0
            ? (points[upper[down]][1] - b) * 0.18
            : 0;
      pos.setXYZ(
        i,
        (a - 0.5 + depth * edge * x * 0.105) * viewport.width,
        (0.5 - b - lid * blink - depth * edge * y * 0.06) * viewport.height,
        -z,
      );
      if (up >= 0 || down >= 0) geometry.attributes.uv.setX(i, a - x * 0.0018);
    });
    pos.needsUpdate = true;
    geometry.attributes.uv.needsUpdate = true;
  });
  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <meshBasicMaterial map={map} side={DoubleSide} toneMapped={false} />
    </mesh>
  );
}
export default function Face(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 3], zoom: 500 }}
      dpr={[1, 1.6]}
      style={{ position: "absolute", inset: 0 }}
    >
      <Surface {...props} />
    </Canvas>
  );
}
