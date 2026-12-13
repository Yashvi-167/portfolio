"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "next-themes";

function CyberCore({ isDark, isMobile }: { isDark: boolean; isMobile: boolean }) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const pointerLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += delta * 0.18;
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.05
      );
      coreGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.z,
        -state.pointer.x * 0.2,
        0.05
      );
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.3;
      cageRef.current.rotation.z += delta * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.45;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.08;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.35;
      ring2Ref.current.rotation.y = -Math.PI / 4 + Math.cos(t * 0.4) * 0.08;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.28;
      ring3Ref.current.rotation.y += delta * 0.22;
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.4;
      satellitesRef.current.rotation.z = Math.sin(t * 0.3) * 0.2;
    }

    if (pointerLightRef.current) {
      pointerLightRef.current.position.x = THREE.MathUtils.lerp(
        pointerLightRef.current.position.x,
        state.pointer.x * 4.5,
        0.08
      );
      pointerLightRef.current.position.y = THREE.MathUtils.lerp(
        pointerLightRef.current.position.y,
        state.pointer.y * 4.5,
        0.08
      );
    }
  });

  const satelliteCoords: [number, number, number][] = [
    [2.05, 0.4, 0],
    [-2.05, -0.4, 0],
    [0, 1.85, 1.1],
    [0, -1.85, -1.1],
    [1.3, -0.9, 1.5],
    [-1.3, 0.9, -1.5],
  ];

  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
      <pointLight
        ref={pointerLightRef}
        position={[2, 2, 3]}
        intensity={isDark ? 14 : 10}
        distance={10}
        color="#22d3ee"
      />
      <pointLight position={[-3, -2, -2]} intensity={8} color="#a855f7" />

      <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.75}>
        <group ref={coreGroupRef}>
          {/* Inner Plasma Core */}
          <mesh>
            <icosahedronGeometry args={[1.02, 4]} />
            <MeshDistortMaterial
              color={isDark ? "#0f172a" : "#1e293b"}
              emissive={isDark ? "#0891b2" : "#0284c7"}
              emissiveIntensity={isDark ? 0.75 : 0.45}
              roughness={0.12}
              metalness={0.9}
              distort={0.34}
              speed={2.4}
            />
          </mesh>

          {/* Geodesic Wireframe Energy Cage */}
          <mesh ref={cageRef}>
            <icosahedronGeometry args={[1.36, 1]} />
            <meshBasicMaterial
              color={isDark ? "#22d3ee" : "#0284c7"}
              wireframe
              transparent
              opacity={isDark ? 0.55 : 0.45}
            />
          </mesh>

          {/* Outer Secondary Octahedron Lattice */}
          <mesh rotation={[0.4, 0.7, 0]}>
            <octahedronGeometry args={[1.6, 0]} />
            <meshBasicMaterial
              color={isDark ? "#a855f7" : "#7c3aed"}
              wireframe
              transparent
              opacity={isDark ? 0.25 : 0.2}
            />
          </mesh>

          {/* Orbital Energy Rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
            <torusGeometry args={[1.9, 0.022, 16, 100]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.4, 0]}>
            <torusGeometry args={[2.18, 0.016, 16, 100]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={1.4}
              toneMapped={false}
            />
          </mesh>

          <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0.6, 0]}>
            <torusGeometry args={[2.42, 0.012, 12, 100]} />
            <meshBasicMaterial
              color="#3b82f6"
              transparent
              opacity={isDark ? 0.5 : 0.35}
            />
          </mesh>

          {/* Orbiting Data Satellites */}
          <group ref={satellitesRef}>
            {satelliteCoords.map((pos, idx) => (
              <mesh key={idx} position={pos}>
                <octahedronGeometry args={[0.085, 0]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? "#22d3ee" : "#c084fc"}
                  emissive={idx % 2 === 0 ? "#22d3ee" : "#a855f7"}
                  emissiveIntensity={2}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      <Sparkles
        count={isMobile ? 28 : 65}
        scale={5.2}
        size={2.2}
        speed={0.45}
        opacity={0.75}
        color={isDark ? "#22d3ee" : "#0284c7"}
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.85}
        maxPolarAngle={Math.PI / 1.45}
        minPolarAngle={Math.PI / 3.2}
      />
    </>
  );
}

export default function Hero3DScene() {
  const { resolvedTheme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", check);
      observer.disconnect();
    };
  }, []);

  const isDark = resolvedTheme !== "light";

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[430px] lg:h-[520px] select-none"
    >
      {/* Subtle Holographic Pedestal Glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-purple-500/20 blur-3xl pointer-events-none" />

      {/* Cyber HUD Frame Accents */}
      <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-cyan-600 dark:text-cyan-400/80">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>SYS.CORE // QUANTUM_3D</span>
      </div>
      <div className="pointer-events-none absolute bottom-3 right-3 font-mono text-[11px] tracking-widest uppercase text-foreground/45 glass px-2.5 py-1 rounded-md">
        Drag to Orbit
      </div>

      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="cursor-grab active:cursor-grabbing"
      >
        <CyberCore isDark={isDark} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
