"use client";

import dynamic from "next/dynamic";

const TechSphere3D = dynamic(
  () => import("@/components/3d/TechSphere3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] sm:h-[440px] lg:h-[500px] cyber-card rounded-3xl flex items-center justify-center">
        <span className="font-mono text-xs text-cyan-400 tracking-widest animate-pulse">
          INITIALIZING 3D TECH SPHERE...
        </span>
      </div>
    ),
  }
);

export default function TechSphereCanvas({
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
  return (
    <TechSphere3D
      activeCategory={activeCategory}
      onSelectCategory={onSelectCategory}
      hoveredTech={hoveredTech}
      onHoverTech={onHoverTech}
    />
  );
}
