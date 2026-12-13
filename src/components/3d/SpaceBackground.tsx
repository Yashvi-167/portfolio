"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "next-themes";

function StarField({
  isDark,
  isMobile,
  scrollYRef,
}: {
  isDark: boolean;
  isMobile: boolean;
  scrollYRef: React.MutableRefObject<number>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const count = isMobile ? 550 : 1100;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const paletteDark = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#a855f7"),
      new THREE.Color("#60a5fa"),
      new THREE.Color("#e2e8f0"),
    ];
    const paletteLight = [
      new THREE.Color("#0284c7"),
      new THREE.Color("#7c3aed"),
      new THREE.Color("#3b82f6"),
      new THREE.Color("#64748b"),
    ];
    const palette = isDark ? paletteDark : paletteLight;

    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 18;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 4;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count, isDark]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollRatio = scrollYRef.current * 0.0005;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.028;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.1 + scrollRatio * 0.3,
        0.05
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -state.pointer.x * 0.1,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.04;
      ringRef.current.position.y = THREE.MathUtils.lerp(
        ringRef.current.position.y,
        -3.2 + scrollRatio * 0.7,
        0.08
      );
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.06 : 0.05}
          vertexColors
          transparent
          opacity={isDark ? 0.85 : 0.45}
          sizeAttenuation
          depthWrite={false}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.2, 0]} position={[0, -3.2, -9]}>
        <torusGeometry args={[7.5, 0.015, 8, 80]} />
        <meshBasicMaterial
          color={isDark ? "#22d3ee" : "#0284c7"}
          transparent
          opacity={isDark ? 0.16 : 0.1}
        />
      </mesh>
    </group>
  );
}

export default function SpaceBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const scrollYRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const onScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    checkMobile();
    onScroll();
    window.addEventListener("resize", checkMobile);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!mounted) return null;

  const isDark = resolvedTheme !== "light";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.12),transparent_55%)]"
            : "bg-[radial-gradient(ellipse_at_top,rgba(2,132,199,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(124,58,237,0.06),transparent_55%)]"
        }`}
      />
      <Canvas
        dpr={1}
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <StarField isDark={isDark} isMobile={isMobile} scrollYRef={scrollYRef} />
      </Canvas>
    </div>
  );
}
