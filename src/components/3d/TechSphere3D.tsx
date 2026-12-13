"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "next-themes";

export interface TechNodeData {
  name: string;
  category: string;
  color: string;
}

export const TECH_NODES: TechNodeData[] = [
  { name: "C", category: "Languages", color: "#38bdf8" },
  { name: "C++", category: "Languages", color: "#22d3ee" },
  { name: "JavaScript", category: "Languages", color: "#facc15" },
  { name: "TypeScript", category: "Languages", color: "#60a5fa" },
  { name: "Python", category: "Languages", color: "#34d399" },
  { name: "React", category: "Frontend", color: "#22d3ee" },
  { name: "Next.js", category: "Frontend", color: "#e2e8f0" },
  { name: "Tailwind", category: "Frontend", color: "#38bdf8" },
  { name: "Framer", category: "Frontend", color: "#f472b6" },
  { name: "Node.js", category: "Backend", color: "#4ade80" },
  { name: "Express", category: "Backend", color: "#2dd4bf" },
  { name: "REST API", category: "Backend", color: "#34d399" },
  { name: "PostgreSQL", category: "Database", color: "#a855f7" },
  { name: "Prisma", category: "Database", color: "#c084fc" },
  { name: "MongoDB", category: "Database", color: "#4ade80" },
  { name: "Git", category: "Tools & DevOps", color: "#fb923c" },
  { name: "Vercel", category: "Tools & DevOps", color: "#f8fafc" },
  { name: "Postman", category: "Tools & DevOps", color: "#f97316" },
];

function getLightAccent(color: string): string {
  const lightMap: Record<string, string> = {
    "#38bdf8": "#0284c7",
    "#22d3ee": "#0369a1",
    "#facc15": "#ca8a04",
    "#60a5fa": "#1d4ed8",
    "#34d399": "#047857",
    "#e2e8f0": "#0f172a",
    "#f472b6": "#be185d",
    "#4ade80": "#15803d",
    "#2dd4bf": "#0f766e",
    "#a855f7": "#6d28d9",
    "#c084fc": "#7e22ce",
    "#fb923c": "#c2410c",
    "#f8fafc": "#0f172a",
    "#f97316": "#c2410c",
  };
  return lightMap[color] ?? color;
}

function createPillTexture(
  label: string,
  accentColor: string,
  isDark: boolean,
  isHighlighted: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 112;
  const ctx = canvas.getContext("2d");
  const resolvedAccent = isDark ? accentColor : getLightAccent(accentColor);

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const x = 16;
    const y = 16;
    const w = canvas.width - 32;
    const h = canvas.height - 32;
    const r = 36;

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();

    ctx.fillStyle = isHighlighted
      ? isDark
        ? "rgba(6, 182, 212, 0.35)"
        : "rgba(3, 105, 161, 0.16)"
      : isDark
      ? "rgba(9, 5, 32, 0.88)"
      : "rgba(255, 255, 255, 0.98)";
    ctx.fill();

    ctx.lineWidth = isHighlighted ? 5 : 3.5;
    ctx.strokeStyle = isHighlighted
      ? isDark
        ? "#22d3ee"
        : "#0369a1"
      : resolvedAccent;
    ctx.stroke();

    // Small status dot
    ctx.beginPath();
    ctx.arc(x + 28, y + h / 2, 7, 0, Math.PI * 2);
    ctx.fillStyle = resolvedAccent;
    ctx.fill();

    // Label text
    ctx.font = "700 32px system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
    ctx.fillText(label, canvas.width / 2 + 12, canvas.height / 2 + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function TechNodeSprite({
  node,
  position,
  isDark,
  isActive,
  dimmed,
  onHover,
  onClick,
}: {
  node: TechNodeData;
  position: [number, number, number];
  isDark: boolean;
  isActive: boolean;
  dimmed: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}) {
  const spriteRef = useRef<THREE.Sprite>(null);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(
    () => createPillTexture(node.name, node.color, isDark, isActive || hovered),
    [node.name, node.color, isDark, isActive, hovered]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame(() => {
    if (!spriteRef.current) return;
    const targetScaleX = hovered || isActive ? 1.25 : 0.96;
    const targetScaleY = targetScaleX * 0.35;
    spriteRef.current.scale.x = THREE.MathUtils.lerp(
      spriteRef.current.scale.x,
      targetScaleX,
      0.14
    );
    spriteRef.current.scale.y = THREE.MathUtils.lerp(
      spriteRef.current.scale.y,
      targetScaleY,
      0.14
    );
  });

  return (
    <sprite
      ref={spriteRef}
      position={position}
      scale={[0.96, 0.336, 1]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <spriteMaterial
        map={texture}
        transparent
        opacity={dimmed && !hovered ? 0.35 : 1}
        depthWrite={false}
      />
    </sprite>
  );
}

function SphereConstellation({
  isDark,
  activeCategory,
  onSelectCategory,
  onHoverTech,
}: {
  isDark: boolean;
  activeCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  onHoverTech: (tech: string | null, category: string | null) => void;
}) {
  const coreRef = useRef<THREE.Mesh>(null);
  const [anyHovered, setAnyHovered] = useState(false);

  // Fibonacci lattice distribution on a sphere
  const nodePositions = useMemo(() => {
    const radius = 2.45;
    const n = TECH_NODES.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return TECH_NODES.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return [
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ] as [number, number, number];
    });
  }, []);

  // Constellation lines connecting sphere center and nearby nodes
  const linePositions = useMemo(() => {
    const coords: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      const [x1, y1, z1] = nodePositions[i];
      // Spokes from inner core
      coords.push(x1 * 0.5, y1 * 0.5, z1 * 0.5, x1 * 0.92, y1 * 0.92, z1 * 0.92);
      // Connect neighbor in sequence
      const next = nodePositions[(i + 1) % nodePositions.length];
      coords.push(x1 * 0.92, y1 * 0.92, z1 * 0.92, next[0] * 0.92, next[1] * 0.92, next[2] * 0.92);
    }
    return new Float32Array(coords);
  }, [nodePositions]);

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.2;
      coreRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={1} />

      <group>
        {/* Inner Translucent Depth Sphere */}
        <mesh>
          <sphereGeometry args={[1.38, 32, 32]} />
          <meshBasicMaterial
            color={isDark ? "#09051d" : "#dbeafe"}
            transparent
            opacity={isDark ? 0.65 : 0.72}
          />
        </mesh>

        {/* Inner Rotating Cyber Wireframe Globe */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color={isDark ? "#22d3ee" : "#0369a1"}
            wireframe
            transparent
            opacity={isDark ? 0.35 : 0.45}
          />
        </mesh>

        {/* Orbital Equator Ring */}
        <mesh rotation={[Math.PI / 2.2, 0.15, 0]}>
          <torusGeometry args={[2.55, 0.012, 12, 96]} />
          <meshBasicMaterial
            color={isDark ? "#a855f7" : "#6d28d9"}
            transparent
            opacity={isDark ? 0.3 : 0.45}
          />
        </mesh>

        {/* Constellation Network Lines */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color={isDark ? "#22d3ee" : "#0369a1"}
            transparent
            opacity={isDark ? 0.18 : 0.28}
          />
        </lineSegments>

        {/* Interactive Tech Sprites */}
        {TECH_NODES.map((node, idx) => {
          const isActive = activeCategory === node.category;
          const dimmed = activeCategory !== null && !isActive;
          return (
            <TechNodeSprite
              key={node.name}
              node={node}
              position={nodePositions[idx]}
              isDark={isDark}
              isActive={isActive}
              dimmed={dimmed}
              onHover={(isHovering) => {
                setAnyHovered(isHovering);
                onHoverTech(
                  isHovering ? node.name : null,
                  isHovering ? node.category : null
                );
              }}
              onClick={() =>
                onSelectCategory(activeCategory === node.category ? null : node.category)
              }
            />
          );
        })}
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!anyHovered}
        autoRotateSpeed={1.1}
      />
    </>
  );
}

export default function TechSphere3D({
  activeCategory,
  onSelectCategory,
  hoveredTech,
  onHoverTech,
}: {
  activeCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  hoveredTech: string | null;
  onHoverTech: (tech: string | null, category: string | null) => void;
}) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[440px] lg:h-[500px] cyber-card rounded-3xl overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 font-mono text-xs font-semibold text-sky-700 dark:text-cyan-400">
        <span className="h-2 w-2 rounded-full bg-sky-600 dark:bg-cyan-400 animate-pulse" />
        <span>3D TECH CONSTELLATION</span>
      </div>

      <div className="pointer-events-none absolute top-4 right-5 z-10 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400">
        {hoveredTech
          ? `NODE: ${hoveredTech}`
          : activeCategory
          ? `FILTER: ${activeCategory}`
          : "DRAG OR CLICK NODE"}
      </div>

      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.4], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="cursor-grab active:cursor-grabbing"
      >
        <SphereConstellation
          isDark={isDark}
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          onHoverTech={onHoverTech}
        />
      </Canvas>
    </div>
  );
}
