"use client"

import { DitheringShader } from "@/components/ui/dithering-shader"

export default function SphereDemo() {
  return (
    <div className="relative flex h-full min-h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">
      <DitheringShader
        className="absolute inset-0 h-full w-full"
        width={1200}
        height={700}
        shape="sphere"
        type="random"
        colorBack="#000000"
        colorFront="#d4d4d8"
        pxSize={2}
        speed={1.5}
      />
      <span className="pointer-events-none z-10 text-center text-6xl leading-none absolute text-white/90 font-semibold tracking-tighter whitespace-pre-wrap">
        Sphere
      </span>
    </div>
  )
}
