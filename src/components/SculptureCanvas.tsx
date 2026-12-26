"use client";

import React, { Component, useEffect, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ChromeSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const smoothScrollRef = useRef(0);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const mesh = meshRef.current;
    const ring = ringRef.current;
    if (!group || !mesh) return;

    const dt = Math.min(delta, 0.05);
    smoothScrollRef.current = THREE.MathUtils.lerp(
      smoothScrollRef.current,
      scrollRef.current,
      1 - Math.exp(-3.5 * dt)
    );

    const p = smoothScrollRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // Choreographed travel across page sections
    // Hero (0.0) -> About (0.18) -> Vahan (0.38) -> Aavora (0.58) -> Work/Tech (0.78) -> Contact (1.0)
    const targetX =
      Math.sin(p * Math.PI * 2.2) * 2.2 + 0.55 * Math.cos(p * Math.PI) + mx * 0.35;
    const targetY =
      Math.cos(p * Math.PI * 1.6) * 0.65 - 0.1 + my * 0.25;
    const targetScale =
      0.92 + Math.sin(p * Math.PI * 2) * 0.22 - (p > 0.45 && p < 0.68 ? 0.18 : 0);

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, 0.06);
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 0.06);

    const s = THREE.MathUtils.lerp(group.scale.x, targetScale, 0.06);
    group.scale.setScalar(s);

    // Subtle organic idle rotation + cursor tilt
    mesh.rotation.y += dt * 0.18;
    mesh.rotation.x = THREE.MathUtils.lerp(
      mesh.rotation.x,
      p * Math.PI * 1.4 + my * 0.25,
      0.05
    );
    mesh.rotation.z = THREE.MathUtils.lerp(
      mesh.rotation.z,
      Math.sin(state.clock.elapsedTime * 0.35) * 0.18 - mx * 0.2,
      0.05
    );

    if (ring) {
      ring.rotation.x = state.clock.elapsedTime * 0.12 + p * 2.2;
      ring.rotation.y = -state.clock.elapsedTime * 0.18 + mx * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[1.8, 0.2, 0]}>
      <Float speed={1.15} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh ref={meshRef} castShadow={false} receiveShadow={false}>
          <icosahedronGeometry args={[1.18, 12]} />
          <MeshDistortMaterial
            color="#c7cec5"
            metalness={0.94}
            roughness={0.16}
            distort={0.34}
            speed={1.35}
            envMapIntensity={1.25}
          />
        </mesh>

        {/* Fine orbital metallic halo */}
        <mesh ref={ringRef} scale={1.58}>
          <torusGeometry args={[1.05, 0.008, 12, 96]} />
          <meshStandardMaterial
            color="#8fa38b"
            metalness={0.92}
            roughness={0.25}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function SculptureCanvas({ fallback }: { fallback: ReactNode }) {
  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="h-full w-full pointer-events-none"
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#f2ede4" />
        <directionalLight position={[-6, -3, -2]} intensity={0.9} color="#8fa38b" />

        {/* Procedural studio environment — zero external HDR fetch */}
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[6, 5, 4]}
            rotation={[0, -Math.PI / 4, 0]}
            scale={[8, 4, 1]}
            color="#f2ede4"
          />
          <Lightformer
            form="circle"
            intensity={1.9}
            position={[-6, 2, 3]}
            rotation={[0, Math.PI / 3, 0]}
            scale={5}
            color="#8fa38b"
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={10}
            color="#c7cec5"
          />
        </Environment>

        <ChromeSculpture />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
