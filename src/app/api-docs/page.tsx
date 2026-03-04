'use client'

import { motion } from 'framer-motion'
import { Terminal } from 'lucide-react'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const Dither = dynamic(
    () => import('@/components/ui/dither'),
    { ssr: false }
)

const codeExample = `POST https://api.ottr.ai/optimize
{
  "prompt": "your prompt here",
  "compression": "medium",
  "model": "gpt-4o"
}

// Returns:
// - optimized prompt
// - token savings
// - rupee savings`

export default function ApiDocsPage() {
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
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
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
                            <Terminal className="w-7 h-7 text-zinc-300" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
                            The Ottr API
                        </h1>
                        <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
                            Optimize prompts programmatically. Pay per call. Integrate in minutes.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-16"
                    >
                        <div className="rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-sm overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                                <span className="w-3 h-3 rounded-full bg-zinc-700" />
                                <span className="w-3 h-3 rounded-full bg-zinc-700" />
                                <span className="w-3 h-3 rounded-full bg-zinc-700" />
                                <span className="ml-3 text-xs text-zinc-500 font-mono">api.ottr.ai</span>
                            </div>
                            <pre className="p-6 text-sm font-mono text-zinc-300 overflow-x-auto leading-relaxed">
                                <code>{codeExample}</code>
                            </pre>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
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
