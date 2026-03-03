"use client"

import DisplayCards from "@/components/ui/display-cards"
import { Zap, TrendingDown, Layers, Shield, Cpu } from "lucide-react"

const ottrCards = [
  {
    icon: <Zap className="size-4 text-emerald-400" />,
    title: "60% Savings",
    description: "Average token reduction per prompt",
    date: "GPT-4o, Claude, Gemini",
    iconClassName: "text-emerald-400",
    titleClassName: "text-emerald-300",
    className:
      "[grid-area:stack] hover:-translate-y-10 hover:z-50 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 before:pointer-events-none grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Shield className="size-4 text-amber-400" />,
    title: "Lossless",
    description: "Meaning preserved, tokens removed",
    date: "Semantic integrity checks",
    iconClassName: "text-amber-400",
    titleClassName: "text-amber-300",
    className:
      "[grid-area:stack] translate-x-12 translate-y-12 hover:-translate-y-1 hover:z-50 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 before:pointer-events-none grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <TrendingDown className="size-4 text-sky-400" />,
    title: "Zero Latency",
    description: "Client-side prompt compression",
    date: "No server round-trips",
    iconClassName: "text-sky-400",
    titleClassName: "text-sky-300",
    className:
      "[grid-area:stack] translate-x-24 translate-y-24 hover:translate-y-12 hover:z-50 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 before:pointer-events-none grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Cpu className="size-4 text-rose-400" />,
    title: "Smart Scoring",
    description: "Real-time prompt quality analysis",
    date: "AI-powered insights",
    iconClassName: "text-rose-400",
    titleClassName: "text-rose-300",
    className:
      "[grid-area:stack] translate-x-36 translate-y-36 hover:translate-y-24 hover:z-50 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 before:pointer-events-none grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Layers className="size-4 text-violet-400" />,
    title: "Multi-Model",
    description: "One prompt, multiple LLM targets",
    date: "4+ models supported",
    iconClassName: "text-violet-400",
    titleClassName: "text-violet-300",
    className: "[grid-area:stack] translate-x-48 translate-y-48 hover:translate-y-36 hover:z-50",
  },
]

function DisplayCardsDemo() {
  return (
    <div className="w-full max-w-lg">
      <DisplayCards cards={ottrCards} />
    </div>
  )
}

export { DisplayCardsDemo }