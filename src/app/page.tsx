'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Zap,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  ChevronRight,
  Star,
  Github,
  Twitter,
  Linkedin,
  Leaf,
  Flame,
  Code,
  Smartphone,
  Bot,
} from 'lucide-react'
import dynamic from 'next/dynamic'
import { NavBarDemo } from '@/components/ui/tubelight-navbar-demo'
import { Compare } from '@/components/ui/compare'

const Dither = dynamic(
  () => import('@/components/ui/dither'),
  { ssr: false }
)
import MagicBento from '@/components/ui/magic-bento'
import TestimonialsV2 from '@/components/ui/testimonial-v2'

const SpiralAnimation = dynamic(
  () => import('@/components/ui/spiral-animation').then((m) => ({ default: m.SpiralAnimation })),
  { ssr: false }
)
const Entropy = dynamic(
  () => import('@/components/ui/entropy').then((m) => ({ default: m.Entropy })),
  { ssr: false }
)

// ─── Token Counting ───────────────────────────────────────────
function countTokens(text: string): number {
  if (!text.trim()) return 0
  const words = text.trim().split(/\s+/)
  return Math.ceil(words.length * 1.33)
}

// ─── Prompt Optimizer Logic ───────────────────────────────────
const FILLER_WORDS = new Set([
  'just', 'really', 'very', 'actually', 'basically', 'simply', 'literally',
  'definitely', 'certainly', 'obviously', 'clearly', 'honestly', 'frankly',
  'essentially', 'practically', 'virtually', 'somewhat', 'rather', 'quite',
  'please', 'kindly', 'perhaps', 'maybe', 'possibly', 'probably',
])

const VERBOSE_PHRASES: [RegExp, string][] = [
  [/\bi would like you to\b/gi, ''],
  [/\bcould you please\b/gi, ''],
  [/\bcan you please\b/gi, ''],
  [/\bplease make sure to\b/gi, ''],
  [/\bit would be great if you could\b/gi, ''],
  [/\bi want you to\b/gi, ''],
  [/\bin order to\b/gi, 'to'],
  [/\bdue to the fact that\b/gi, 'because'],
  [/\bat this point in time\b/gi, 'now'],
  [/\bin the event that\b/gi, 'if'],
  [/\bfor the purpose of\b/gi, 'to'],
  [/\bwith regard to\b/gi, 'about'],
  [/\bin spite of the fact that\b/gi, 'although'],
  [/\bon the other hand\b/gi, 'however'],
  [/\bas a matter of fact\b/gi, ''],
  [/\bit is important to note that\b/gi, ''],
  [/\bit should be noted that\b/gi, ''],
  [/\bneedless to say\b/gi, ''],
  [/\bas you can see\b/gi, ''],
  [/\bas mentioned earlier\b/gi, ''],
  [/\bas previously stated\b/gi, ''],
  [/\bin my opinion\b/gi, ''],
  [/\bi think that\b/gi, ''],
  [/\bi believe that\b/gi, ''],
]

const AGGRESSIVE_PHRASES: [RegExp, string][] = [
  [/\bmake sure that\b/gi, 'ensure'],
  [/\btake into account\b/gi, 'consider'],
  [/\ba large number of\b/gi, 'many'],
  [/\ba significant amount of\b/gi, 'much'],
  [/\bin the near future\b/gi, 'soon'],
  [/\bat the present time\b/gi, 'now'],
  [/\bhas the ability to\b/gi, 'can'],
  [/\bis able to\b/gi, 'can'],
  [/\bin the process of\b/gi, ''],
  [/\bthe fact that\b/gi, 'that'],
  [/\bon a daily basis\b/gi, 'daily'],
  [/\bin a timely manner\b/gi, 'promptly'],
  [/\bprovide me with\b/gi, 'give'],
  [/\bgive me a detailed\b/gi, 'detail'],
  [/\bwrite me a\b/gi, 'write a'],
]

function optimizePrompt(text: string, level: 'light' | 'medium' | 'aggressive'): string {
  if (!text.trim()) return ''
  let result = text

  // Light: remove filler words
  if (level === 'light' || level === 'medium' || level === 'aggressive') {
    const words = result.split(/\s+/)
    result = words.filter((w) => !FILLER_WORDS.has(w.toLowerCase().replace(/[.,!?;:]/g, ''))).join(' ')
  }

  // Medium: replace verbose phrases
  if (level === 'medium' || level === 'aggressive') {
    for (const [pattern, replacement] of VERBOSE_PHRASES) {
      result = result.replace(pattern, replacement)
    }
  }

  // Aggressive: simplify structure further
  if (level === 'aggressive') {
    for (const [pattern, replacement] of AGGRESSIVE_PHRASES) {
      result = result.replace(pattern, replacement)
    }
    // Remove repeated whitespace and trim
    result = result.replace(/\.\s*\./g, '.')
  }

  // Clean up
  result = result.replace(/\s{2,}/g, ' ').trim()
  result = result.replace(/\s+([.,!?;:])/g, '$1')

  // Capitalize first letter
  if (result.length > 0) {
    result = result.charAt(0).toUpperCase() + result.slice(1)
  }

  return result
}

// ─── Prompt Scorer ────────────────────────────────────────────
function scorePrompt(text: string): { score: number; feedback: string } {
  if (!text.trim()) return { score: 0, feedback: 'Enter a prompt to get a score.' }
  let score = 5
  const lower = text.toLowerCase()

  // Length check
  const wordCount = text.trim().split(/\s+/).length
  if (wordCount > 10) score += 1
  if (wordCount > 30) score += 1
  if (wordCount > 200) score -= 1

  // Specificity
  if (/\b(step[- ]by[- ]step|structured|format|example|json|markdown|bullet)\b/i.test(lower)) score += 1
  if (/\b(role|act as|you are|persona)\b/i.test(lower)) score += 1

  // Negative signals
  const fillerCount = text.split(/\s+/).filter((w) => FILLER_WORDS.has(w.toLowerCase().replace(/[.,!?;:]/g, ''))).length
  if (fillerCount > 3) score -= 1
  if (fillerCount > 8) score -= 1
  if (/\b(idk|dunno|stuff|things|whatever)\b/i.test(lower)) score -= 1

  score = Math.max(1, Math.min(10, score))

  const feedbacks: Record<number, string> = {
    1: 'Very vague. Add context, constraints, and a clear objective.',
    2: 'Needs significant improvement. Define the task clearly.',
    3: 'Too generic. Specify format, audience, and constraints.',
    4: 'Below average. Add more structure and remove filler words.',
    5: 'Average prompt. Adding examples or format specs would help.',
    6: 'Decent prompt. Consider adding output format constraints.',
    7: 'Good prompt. Well-structured with clear intent.',
    8: 'Great prompt. Specific, structured, and efficient.',
    9: 'Excellent! Clear, concise, and well-constrained.',
    10: 'Perfect prompt. Optimal clarity and efficiency.',
  }

  return { score, feedback: feedbacks[score] }
}

// ─── Cost Calculator ──────────────────────────────────────────
const MODEL_PRICING = {
  'GPT-4o': { input: 0.0025, output: 0.01 },
  'Claude 3.5': { input: 0.003, output: 0.015 },
  'Gemini Pro': { input: 0.00125, output: 0.005 },
  Copilot: { input: 0.003, output: 0.012 },
} as const

const USD_TO_INR = 85.5

function calculateCost(tokens: number, model: keyof typeof MODEL_PRICING): number {
  return (tokens / 1000) * MODEL_PRICING[model].input * USD_TO_INR
}

// ─── Compression Levels ───────────────────────────────────────
const COMPRESSION_LEVELS = [
  { id: 'light' as const, label: 'Light', desc: 'Remove filler words', iconName: 'leaf' as const },
  { id: 'medium' as const, label: 'Medium', desc: 'Simplify phrasing', iconName: 'zap' as const },
  { id: 'aggressive' as const, label: 'Aggressive', desc: 'Maximum compression', iconName: 'flame' as const },
]

// ─── Pricing ──────────────────────────────────────────────────
const PRICING = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    desc: 'For individuals getting started',
    features: ['50 optimizations/day', 'Light compression', 'Basic token counter', 'Single model cost view'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Basic',
    price: '₹199',
    period: '/month',
    desc: 'For regular prompt engineers',
    features: ['Unlimited optimizations', 'All compression levels', 'Multi-model comparison', 'Prompt scoring', 'Export optimized prompts', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Pro',
    price: '₹499',
    period: '/month',
    desc: 'For teams and power users',
    features: ['Everything in Basic', 'API access', 'Batch optimization', 'Custom compression rules', 'Team workspace', 'Analytics dashboard', 'Dedicated support'],
    cta: 'Start Free Trial',
    highlighted: false,
  },
]

const HERO_HEADLINES = [
  'Write less tokens.',
  'Spend less money.',
  'Build faster.',
  'Prompt smarter.',
  'Ship more.',
]

function HeroCyclingHeadline() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_HEADLINES.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] min-h-[1.2em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={HERO_HEADLINES[index]}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="block bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-100 bg-clip-text text-transparent"
        >
          {HERO_HEADLINES[index]}
        </motion.span>
      </AnimatePresence>
    </h1>
  )
}

const COMPRESSION_ICONS = {
  leaf: Leaf,
  zap: Zap,
  flame: Flame,
} as const

// ═══════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function Home() {
  const PRELOADER_DURATION_MS = 15000
  const PRELOADER_REVEAL_LEAD_MS = 3000

  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('ottr-preloader-seen')) {
      return false
    }
    return true
  })
  const [preloaderReady, setPreloaderReady] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [compressionLevel, setCompressionLevel] = useState<'light' | 'medium' | 'aggressive'>('medium')
  const [optimizedResult, setOptimizedResult] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [isOptimizing, setIsOptimizing] = useState(false)
  const optimizerRef = useRef<HTMLDivElement>(null)

  const tokens = countTokens(prompt)
  const optimizedTokens = optimizedResult ? countTokens(optimizedResult) : 0
  const score = scorePrompt(prompt)

  useEffect(() => {
    const handlePreloaderReady = () => setPreloaderReady(true)

    window.addEventListener('spiral-preloader-ready', handlePreloaderReady)

    const fallbackTimer = setTimeout(
      handlePreloaderReady,
      PRELOADER_DURATION_MS - PRELOADER_REVEAL_LEAD_MS,
    )

    return () => {
      window.removeEventListener('spiral-preloader-ready', handlePreloaderReady)
      clearTimeout(fallbackTimer)
    }
  }, [])

  const handleOptimize = useCallback(() => {
    if (!prompt.trim()) return
    setIsOptimizing(true)
    setTimeout(() => {
      const result = optimizePrompt(prompt, compressionLevel)
      setOptimizedResult(result)
      setIsOptimizing(false)
    }, 800)
  }, [prompt, compressionLevel])

  const handleCopy = useCallback(async () => {
    if (!optimizedResult) return
    await navigator.clipboard.writeText(optimizedResult)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [optimizedResult])

  const handleEnter = useCallback(() => {
    sessionStorage.setItem('ottr-preloader-seen', '1')
    setShowPreloader(false)
  }, [])

  const scrollToOptimizer = useCallback(() => {
    optimizerRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const savedTokens = optimizedResult ? tokens - optimizedTokens : 0
  const savedPercentage = tokens > 0 && optimizedResult ? Math.round((savedTokens / tokens) * 100) : 0

  // ─── Preloader ────────────────────────────────────────────
  if (showPreloader) {
    return (
      <div className="fixed inset-0 w-full h-full overflow-hidden bg-black z-50">
        <div className="absolute inset-0">
          <SpiralAnimation />
        </div>
        <AnimatePresence>
          {preloaderReady && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center z-10"
            >
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.3em' }}
                animate={{ opacity: 0.5, letterSpacing: '0.5em' }}
                transition={{ duration: 2, delay: 0.3 }}
                className="text-white/50 text-xs uppercase tracking-widest mb-8 font-light"
              >
                AI Prompt Optimizer
              </motion.p>
              <motion.button
                onClick={handleEnter}
                whileHover={{ scale: 1.05, letterSpacing: '0.35em' }}
                whileTap={{ scale: 0.95 }}
                className="text-white text-2xl tracking-[0.25em] uppercase font-extralight
                  hover:text-white/90 transition-all duration-700 cursor-pointer"
              >
                Enter Ottr
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // ─── Main Page ────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-background"
    >
      <NavBarDemo />

      {/* ─── Hero Section ──────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          <Dither
            waveColor={[0.5, 0.5, 0.5]}
            disableAnimation={false}
            enableMouseInteraction
            mouseRadius={0.3}
            colorNum={4.5}
            pixelSize={2}
            waveAmplitude={0.37}
            waveFrequency={2.8}
            waveSpeed={0.05}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-zinc-300 animate-pulse" />
              <span className="text-xs text-white">Now in public beta</span>
            </div>

            <HeroCyclingHeadline />

            {/* Intro paragraph & CTAs */}
            <div className="max-w-3xl mx-auto px-6 sm:px-12 py-8 mt-6 sm:mt-8">
              <p className="text-lg sm:text-xl text-white max-w-2xl mx-auto leading-relaxed">
                Ottr compresses your AI prompts by up to 80%.
                Save tokens across GPT-4o, Claude, Gemini and Copilot.
                Built for developers who think in systems.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={scrollToOptimizer}
                  className="group flex items-center gap-2 bg-white text-zinc-950 px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:-translate-y-0.5"
                >
                  Try the Optimizer
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </button>
                <a href="#features"
                  className="group flex items-center gap-2 text-zinc-300 hover:text-white transition-all duration-300 px-6 py-3.5 text-base">
                  Learn more
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 sm:mt-20 flex justify-center w-full"
          >
            <div className="grid grid-cols-3 gap-8 sm:gap-16 px-8 sm:px-12 py-6">
              {[
                { value: '80%', label: 'Token savings' },
                { value: '6+', label: 'Models supported' },
                { value: '0ms', label: 'Latency' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center group cursor-default"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-white transition-all duration-300 group-hover:scale-105">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-300 mt-1 transition-colors duration-300 group-hover:text-white">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Prompt Optimizer Section ──────────────────────── */}
      <section id="optimizer" ref={optimizerRef} className="py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Optimize your prompt
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Paste your prompt below. Ottr will compress it while preserving every bit of meaning.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Input Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 sm:space-y-5"
            >
              <div className="rounded-2xl border border-white/8 bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <label htmlFor="prompt-input" className="text-sm font-medium text-muted-foreground">Your Prompt</label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Tokens:</span>
                    <span className={`text-sm font-mono font-semibold tabular-nums ${tokens > 0 ? 'text-zinc-300' : 'text-muted-foreground'
                      }`}>
                      {tokens}
                    </span>
                  </div>
                </div>
                <textarea
                  id="prompt-input"
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value)
                    setOptimizedResult(null)
                  }}
                  placeholder="I would like you to please write me a very detailed and comprehensive blog post about the various different benefits and advantages of using artificial intelligence in the modern workplace..."
                  className="w-full h-48 sm:h-56 bg-transparent border-0 resize-none text-sm leading-relaxed
                    placeholder:text-muted-foreground/40 focus:outline-none focus:ring-0"
                />
              </div>

              {/* Prompt Score */}
              {prompt.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-white/8 bg-card p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-muted-foreground">Prompt Quality</span>
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-zinc-300 fill-zinc-300" />
                      <span className="text-lg font-bold tabular-nums">{score.score}</span>
                      <span className="text-sm text-muted-foreground">/10</span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${score.score * 10}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(to right, 
                          ${score.score <= 3 ? 'oklch(0.45 0 0)' : score.score <= 6 ? 'oklch(0.65 0 0)' : 'oklch(0.8 0 0)'},
                          ${score.score <= 3 ? 'oklch(0.55 0 0)' : score.score <= 6 ? 'oklch(0.75 0 0)' : 'oklch(0.9 0 0)'}
                        )`,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{score.feedback}</p>
                </motion.div>
              )}

              {/* Compression Level */}
              <div className="rounded-2xl border border-white/8 bg-card p-5">
                <label className="text-sm font-medium text-muted-foreground block mb-3">
                  Compression Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {COMPRESSION_LEVELS.map((level) => (
                    <button
                      key={level.id}
                      onClick={() => {
                        setCompressionLevel(level.id)
                        setOptimizedResult(null)
                      }}
                      className={`group flex flex-col items-center gap-1 px-3 py-3 rounded-xl border text-center transition-all duration-300 transform cursor-pointer hover:-translate-y-1 hover:shadow-lg ${compressionLevel === level.id
                        ? 'border-zinc-500 bg-zinc-500/10 text-zinc-100 shadow-[0_0_15px_rgba(255,255,255,0.05)]'
                        : 'border-white/5 bg-white/5 text-zinc-400 hover:border-zinc-500/30 hover:bg-zinc-500/10 hover:text-zinc-200'
                        }`}
                    >
                      {(() => { const Icon = COMPRESSION_ICONS[level.iconName]; return <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />; })()}
                      <span className="text-xs font-semibold tracking-wide">{level.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optimize Button */}
              <button
                onClick={handleOptimize}
                disabled={!prompt.trim() || isOptimizing}
                className="w-full py-3.5 rounded-xl font-semibold text-zinc-900 text-sm tracking-wide
                  bg-gradient-to-r from-zinc-200 to-zinc-400
                  hover:from-white hover:to-zinc-300 disabled:opacity-30 disabled:cursor-not-allowed
                  transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
              >
                {isOptimizing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Optimize Prompt
                  </>
                )}
              </button>
              <p className="mt-3 text-xs text-zinc-500 text-center">
                Compatible with GPT-4o · Claude · Gemini · Copilot · Cursor · Mistral
              </p>
            </motion.div>

            {/* Output Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 sm:space-y-5"
            >
              <AnimatePresence mode="wait">
                {optimizedResult ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4 sm:space-y-5"
                  >
                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-2xl border border-white/8 bg-card p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Original</div>
                        <div className="text-xl font-bold tabular-nums">{tokens}</div>
                        <div className="text-xs text-muted-foreground">tokens</div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-card p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Optimized</div>
                        <div className="text-xl font-bold text-zinc-300 tabular-nums">{optimizedTokens}</div>
                        <div className="text-xs text-muted-foreground">tokens</div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-card p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Saved</div>
                        <div className="text-xl font-bold text-zinc-200 tabular-nums">{savedPercentage}%</div>
                        <div className="text-xs text-muted-foreground">{savedTokens} tokens</div>
                      </div>
                    </div>

                    {/* Cost Saved */}
                    <div className="rounded-2xl border border-zinc-300/20 bg-zinc-300/5 p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Estimated savings (GPT-4o)</span>
                        <span className="text-lg font-bold text-zinc-300">
                          ₹{(calculateCost(tokens, 'GPT-4o') - calculateCost(optimizedTokens, 'GPT-4o')).toFixed(4)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Per request · ₹{((calculateCost(tokens, 'GPT-4o') - calculateCost(optimizedTokens, 'GPT-4o')) * 1000).toFixed(2)}/1K requests
                      </p>
                    </div>

                    {/* Optimized Prompt */}
                    <div className="rounded-2xl border border-white/8 bg-card p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-muted-foreground">Optimized Prompt</span>
                        <button
                          onClick={handleCopy}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs
                            border border-white/10 hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-zinc-300" />
                              <span className="text-zinc-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{optimizedResult}</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="rounded-2xl border border-dashed border-white/10 bg-card/50 p-8 sm:p-12 flex flex-col items-center justify-center min-h-[400px] text-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-300/10 to-zinc-500/10
                      flex items-center justify-center mb-5 border border-white/5">
                      <Sparkles className="w-7 h-7 text-zinc-300/60" />
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Your optimized prompt will appear here
                    </p>
                    <p className="text-muted-foreground/50 text-xs mt-2">
                      Paste a prompt and click Optimize
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Entropy Visualization + Display Cards ─────────── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Order from chaos
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Watch the difference between a normal prompt and an optimized one — visualized as particle entropy.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-shrink-0"
            >
              <div className="rounded-2xl border border-white/8 overflow-hidden">
                <Entropy size={500} className="rounded-2xl" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-shrink-0"
            >
              <div className="p-4 border rounded-3xl bg-neutral-950 border-white/10">
                <Compare
                  firstImage="/images/optimised-prompt.png"
                  secondImage="/images/normal-prompt.png"
                  firstImageClassName="object-cover object-left-top"
                  secondImageClassname="object-cover object-left-top"
                  className="h-[350px] w-[350px] md:h-[500px] md:w-[500px] rounded-2xl"
                  slideMode="hover"
                  autoplay
                  autoplayDuration={4000}
                />
              </div>
              <div className="flex items-center justify-between mt-6 px-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-zinc-300 text-xs font-semibold tracking-wide justify-center backdrop-blur-sm transition-all duration-300 hover:bg-zinc-500/20 hover:border-zinc-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 animate-pulse" />
                  Optimised Prompt
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 text-xs font-semibold tracking-wide justify-center backdrop-blur-sm transition-all duration-300 hover:bg-zinc-800/80 hover:border-zinc-600/50">
                  Normal Prompt
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-12 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-white/60" />
              <span className="text-sm text-muted-foreground">Normal Prompt — chaotic, verbose</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-white" />
              <span className="text-sm text-muted-foreground">Optimized — structured, efficient</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Multi-Model Cost Comparison ───────────────────── */}
      <section className="py-16 sm:py-24 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Cost across models
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              See exactly how much you save per 1,000 tokens across every major AI model.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-white/8 bg-card overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    <th className="text-left px-6 py-4 text-muted-foreground font-medium">Model</th>
                    <th className="text-right px-6 py-4 text-muted-foreground font-medium">Input ₹/1K tokens</th>
                    <th className="text-right px-6 py-4 text-muted-foreground font-medium">Output ₹/1K tokens</th>
                    <th className="text-right px-6 py-4 text-muted-foreground font-medium">
                      {optimizedResult ? 'Your Savings' : 'Cost for 1K tokens'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(Object.entries(MODEL_PRICING) as [keyof typeof MODEL_PRICING, { input: number; output: number }][]).map(
                    ([model, pricing]) => {
                      const inputCostPer1K = (pricing.input * USD_TO_INR).toFixed(2)
                      const outputCostPer1K = (pricing.output * USD_TO_INR).toFixed(2)
                      const savings = optimizedResult
                        ? (calculateCost(tokens, model) - calculateCost(optimizedTokens, model)).toFixed(4)
                        : (pricing.input * USD_TO_INR).toFixed(2)
                      return (
                        <tr key={model} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                          <td className="px-6 py-4 font-medium">{model}</td>
                          <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">₹{inputCostPer1K}</td>
                          <td className="px-6 py-4 text-right tabular-nums text-muted-foreground">₹{outputCostPer1K}</td>
                          <td className="px-6 py-4 text-right tabular-nums font-medium">
                            {optimizedResult ? (
                              <span className="text-zinc-300">₹{savings}</span>
                            ) : (
                              <span>₹{savings}</span>
                            )}
                          </td>
                        </tr>
                      )
                    }
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Features Section ──────────────────────────────── */}
      <section id="features" className="py-16 sm:py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Everything you need
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Built by prompt engineers, for prompt engineers. Every feature is designed to save you time and money.
            </p>
          </motion.div>

          <MagicBento
            textAutoHide={true}
            enableStars
            enableSpotlight
            enableBorderGlow={true}
            enableTilt
            enableMagnetism={false}
            clickEffect
            spotlightRadius={400}
            particleCount={12}
            glowColor="192, 192, 192"
            disableAnimations={false}
          />
        </div>
      </section>

      {/* ─── Coming Soon Section ───────────────────────────── */}
      <section className="py-16 sm:py-24 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              We are just getting started.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Here is what is shipping next.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                icon: Code,
                title: 'VS Code Extension',
                desc: 'Live token counter in your sidebar. One click optimize before sending to Copilot. Auto-generated memory.md. Error bookmarking. Smart context compression. Your entire project history, always remembered.',
              },
              {
                icon: Smartphone,
                title: 'Mobile App',
                desc: 'Ottr in your pocket. Optimize on the go. Voice input. Hindi and Hinglish support. Syncs with your VS Code extension and memory.',
              },
              {
                icon: Bot,
                title: 'Autonomous Agent',
                desc: 'Give one goal. Ottr plans the work, executes tasks in order, checks them off in your memory.md todo list, and auto-prepares the next prompt with full context. Watch your project build itself.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group rounded-2xl border border-white/8 bg-card p-6 sm:p-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-zinc-500/30"
                >
                  <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-zinc-300/10 text-zinc-400 border border-zinc-300/20 font-medium">
                    Coming Soon
                  </span>
                  <div className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-zinc-300" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">{item.desc}</p>
                  <button className="px-5 py-2.5 rounded-xl text-sm font-medium border border-white/10 text-zinc-300 hover:bg-white/5 hover:text-white transition-all duration-300 cursor-pointer">
                    Join Waitlist
                  </button>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Pricing Section ───────────────────────────────── */}
      <section id="pricing" className="py-16 sm:py-24 border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Simple pricing
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Start free. Scale when you need to. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {PRICING.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`group rounded-2xl border p-6 sm:p-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${plan.highlighted
                  ? 'border-zinc-300/40 bg-gradient-to-b from-zinc-300/8 to-transparent shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]'
                  : 'border-white/8 bg-card hover:border-white/20'
                  }`}
              >
                {plan.highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
                )}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    {plan.highlighted && (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full
                        bg-zinc-300/10 text-zinc-300 border border-zinc-300/20 font-medium">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{plan.desc}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm ml-1">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform group-hover:scale-[1.02] cursor-pointer ${plan.highlighted
                    ? 'bg-gradient-to-r from-zinc-300 to-zinc-500 text-white hover:from-white hover:to-zinc-300 hover:text-zinc-900 shadow-lg shadow-zinc-500/20'
                    : 'bg-white/5 text-zinc-300 hover:bg-zinc-800 hover:text-white border border-white/10 hover:border-zinc-600/50'
                    }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─────────────────────────────────── */}
      <div className="border-t border-white/5">
        <TestimonialsV2 />
      </div>

      <footer className="border-t border-white/5 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-zinc-300 to-zinc-500 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-base font-semibold tracking-tight">Ottr</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">
                Write better prompts. Save more tokens. Cut AI costs.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Product</h4>
              <ul className="space-y-2.5">
                <li><a href="#optimizer" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Optimizer</a></li>
                <li><a href="#features" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Features</a></li>
                <li><a href="#pricing" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Pricing</a></li>
                <li><a href="/extension" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Extension</a></li>
                <li><a href="/app" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Mobile App</a></li>
                <li><a href="/api-docs" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Company</h4>
              <ul className="space-y-2.5">
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">About</a></li>
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Legal</h4>
              <ul className="space-y-2.5">
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Privacy</a></li>
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Terms</a></li>
                <li><a href="#" className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-300">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; 2026 Ottr. Made in India.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-500 hover:text-zinc-300 hover:-translate-y-0.5 transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-zinc-500 hover:text-zinc-300 hover:-translate-y-0.5 transition-all duration-300">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-zinc-500 hover:text-zinc-300 hover:-translate-y-0.5 transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </motion.div>
  )
}
