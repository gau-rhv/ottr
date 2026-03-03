"use client"

import { useState } from "react"
import { MeshGradient, DotOrbit } from "@paper-design/shaders-react"

export default function DemoOne() {
    const [intensity, setIntensity] = useState(1.5)
    const [speed, setSpeed] = useState(1.0)
    const [isInteracting, setIsInteracting] = useState(false)
    const [activeEffect, setActiveEffect] = useState("mesh")
    const [copied, setCopied] = useState(false)

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText("pnpm i 21st")
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            console.error("Failed to copy text: ", err)
        }
    }

    return (
        <div className="w-full h-screen bg-black relative overflow-hidden">
            {activeEffect === "mesh" && (
                <MeshGradient
                    className="w-full h-full absolute inset-0"
                    colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
                    speed={speed}
                    backgroundColor="#000000"
                />
            )}

            {activeEffect === "dots" && (
                <div className="w-full h-full absolute inset-0 bg-black">
                    <DotOrbit
                        className="w-full h-full"
                        dotColor="#333333"
                        orbitColor="#1a1a1a"
                        speed={speed}
                        intensity={intensity}
                    />
                </div>
            )}

            {activeEffect === "combined" && (
                <>
                    <MeshGradient
                        className="w-full h-full absolute inset-0"
                        colors={["#000000", "#1a1a1a", "#333333", "#ffffff"]}
                        speed={speed * 0.5}
                        wireframe="true"
                        backgroundColor="#000000"
                    />
                    <div className="w-full h-full absolute inset-0 opacity-60">
                        <DotOrbit
                            className="w-full h-full"
                            dotColor="#333333"
                            orbitColor="#1a1a1a"
                            speed={speed * 1.5}
                            intensity={intensity * 0.8}
                        />
                    </div>
                </>
            )}

            {/* UI Overlay */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Header */}
                <div className="absolute top-8 left-8 pointer-events-auto"></div>

                {/* Effect Controls */}
                <div className="absolute bottom-8 left-8 pointer-events-auto"></div>

                {/* Parameter Controls */}
                <div className="absolute bottom-8 right-8 pointer-events-auto space-y-4"></div>

                {/* Status indicator */}
                <div className="absolute top-8 right-8 pointer-events-auto"></div>
            </div>
        </div>
    )
}
