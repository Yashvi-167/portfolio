"use client";

import dynamic from "next/dynamic";

const Hero3DScene = dynamic(
  () => import("@/components/3d/Hero3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[360px] sm:h-[430px] lg:h-[520px] flex items-center justify-center">
        <div className="relative w-48 h-48 rounded-full border border-cyan-500/30 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full border-2 border-dashed border-purple-500/40 animate-spin" />
          <span className="absolute font-mono text-xs text-cyan-400 tracking-widest">
            LOADING 3D...
          </span>
        </div>
      </div>
    ),
  }
);

export default function Hero3DCanvas() {
  return <Hero3DScene />;
}
