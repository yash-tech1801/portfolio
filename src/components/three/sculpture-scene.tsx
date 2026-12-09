"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { DoubleSide, MathUtils, type Mesh } from "three";
import { ribbonGeometry, ribbonRotation as restingRotation } from "./ribbon-geometry";

type SceneProps = {
  active: boolean;
  autoRotate: boolean;
  onReady: (ready: boolean) => void;
  onContextLost: (lost: boolean) => void;
};

function Ribbon({ active, autoRotate, onReady, onContextLost }: SceneProps) {
  const mesh = useRef<Mesh>(null);
  const geometry = useMemo(() => ribbonGeometry(), []);
  const firstFrame = useRef(true);
  const pointer = useRef<{ initialX: number; initialY: number; x: number; y: number } | null>(null);
  const elapsed = useRef(0);
  const { gl, invalidate, size } = useThree();
  const scale = Math.min(size.width, size.height) / 490;

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const canvas = gl.domElement;
    const move = (event: PointerEvent) => {
      if (!active || !mesh.current) return;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      if (event.pointerType === "touch") return;
      const base = pointer.current ?? {
        initialX: mesh.current.rotation.x, initialY: mesh.current.rotation.y, x, y,
      };
      pointer.current = { ...base, x, y };
      invalidate();
    };
    const reset = () => {
      if (!active) return;
      pointer.current = null;
      invalidate();
    };
    const lost = () => onContextLost(true);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerenter", move);
    canvas.addEventListener("pointerleave", reset);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerenter", move);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [active, gl, invalidate, onContextLost]);

  useEffect(() => {
    if (!active) pointer.current = null;
    else invalidate();
  }, [active, autoRotate, invalidate]);

  useFrame((_, delta) => {
    if (firstFrame.current) {
      firstFrame.current = false;
      onReady(true);
    }
    if (!active || !mesh.current) return;
    const step = Math.min(delta, 0.05);
    const rotation = mesh.current.rotation;
    const hover = pointer.current;
    if (hover) {
      const x = hover.initialX + hover.y * 0.65;
      const y = hover.initialY + hover.x * 0.9;
      rotation.x = MathUtils.damp(rotation.x, x, 8, step);
      rotation.y = MathUtils.damp(rotation.y, y, 8, step);
      if (Math.abs(rotation.x - x) + Math.abs(rotation.y - y) > 0.001) invalidate();
    } else if (autoRotate) {
      elapsed.current += step;
      rotation.y += step * 0.34;
      rotation.x = MathUtils.damp(rotation.x, restingRotation[0] + 0.16 * Math.sin(elapsed.current * 0.72), 1.8, step);
      invalidate();
    }
  });

  return (
    <mesh ref={mesh} rotation={restingRotation} scale={scale} geometry={geometry}>
      <meshStandardMaterial side={DoubleSide} vertexColors metalness={0.31} roughness={0.31} />
    </mesh>
  );
}

export default function SculptureScene(props: SceneProps) {
  return (
    <Canvas frameloop={props.active ? "demand" : "never"} dpr={[1, 1.5]} orthographic
      camera={{ position: [0, 0, 7], zoom: 112 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}>
      <hemisphereLight args={["#f4f4ff", "#2c282f", 2]} />
      <directionalLight color="#ffffff" intensity={3.3} position={[-3, 5, 4]} />
      <directionalLight color="#FF0000" intensity={3.3} position={[3, -2, 1]} />
      <Ribbon {...props} />
    </Canvas>
  );
}
