'use client'

import { motion } from 'framer-motion'
import { Smartphone, Mic, Languages, RefreshCw, Wifi } from 'lucide-react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ContainerScroll } from '@/components/ui/container-scroll'

const Dither = dynamic(
    () => import('@/components/ui/dither'),
    { ssr: false }
)

const SpiralAnimation = dynamic(
    () => import('@/components/ui/spiral-animation').then((m) => ({ default: m.SpiralAnimation })),
    { ssr: false }
)

const features = [
    { icon: Mic, label: 'Voice to optimized prompt' },
    { icon: Languages, label: 'Hindi and Hinglish support' },
    { icon: RefreshCw, label: 'Syncs memory.md with VS Code' },
    { icon: Wifi, label: 'Offline prompt library' },
]

export default function MobileAppPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <div className="fixed inset-0 z-0 opacity-30">
                <Dither
                    waveColor={[0.5, 0.5, 0.5]}
                    disableAnimation={false}
                    enableMouseInteraction={false}
                    mouseRadius={0.3}
                    colorNum={4.5}
                    pixelSize={2}
                    waveAmplitude={0.37}
                    waveFrequency={2.8}
                    waveSpeed={0.02}
                />
            </div>

            <div className="relative z-10">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <Link href="/" className="inline-block mb-8 text-sm text-zinc-500 hover:text-white transition-colors duration-300">
                            &larr; Back to Ottr
                        </Link>

                        <div className="w-14 h-14 mx-auto rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center mb-8">
                            <Smartphone className="w-7 h-7 text-zinc-300" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
                            Ottr Mobile
                        </h1>
                        <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
                            Optimize from anywhere. Voice input. Hindi support. Syncs with your VS Code extension.
                        </p>
                    </motion.div>
                </div>

                {/* Container Scroll with Spiral Animation */}
                <div className="overflow-hidden">
                    <ContainerScroll
                        titleComponent={
                            <p className="text-lg text-zinc-500 mb-4">
                                Prompt optimization in your pocket
                            </p>
                        }
                    >
                        <div className="h-full w-full relative bg-black">
                            <SpiralAnimation />
                        </div>
                    </ContainerScroll>
                </div>

                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {features.map((feat, i) => {
                            const Icon = feat.icon
                            return (
                                <div key={feat.label}>
                                    <div className="flex items-center gap-4 py-5">
                                        <Icon className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                                        <span className="text-base text-zinc-300">{feat.label}</span>
                                    </div>
                                    {i < features.length - 1 && (
                                        <div className="border-b border-white/5" />
                                    )}
                                </div>
                            )
                        })}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-16 text-center"
                    >
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="you@email.com"
                                className="w-full sm:flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                            />
                            <button className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-all duration-300 cursor-pointer whitespace-nowrap">
                                Join Waitlist
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
