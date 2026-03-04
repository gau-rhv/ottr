'use client'

import { motion } from 'framer-motion'
import { Code, Zap, Brain, Bookmark, GitBranch, Bot, FileText } from 'lucide-react'
import dynamic from 'next/dynamic'
import Link from 'next/link'

const Dither = dynamic(
    () => import('@/components/ui/dither'),
    { ssr: false }
)

const features = [
    { icon: Zap, label: 'Live token counter in sidebar' },
    { icon: Brain, label: 'Auto-generated project memory.md' },
    { icon: Bookmark, label: 'Smart error and code bookmarking' },
    { icon: GitBranch, label: 'GitHub repo context compression' },
    { icon: Bot, label: 'Autonomous task agent with todo list' },
    { icon: FileText, label: 'Decision log and weekly summaries' },
]

export default function ExtensionPage() {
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
                            <Code className="w-7 h-7 text-zinc-300" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
                            Ottr for VS Code
                        </h1>
                        <p className="text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
                            Your prompt optimizer, memory system and autonomous agent — all inside your editor.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-16"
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
