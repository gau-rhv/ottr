import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ottr — AI Prompt Optimizer | Write Better Prompts, Save More Tokens',
  description:
    'Ottr optimizes your AI prompts for maximum efficiency. Reduce token usage by up to 60%, save costs across GPT-4o, Claude, Gemini, and Copilot. Try it free.',
  keywords: ['AI prompt optimizer', 'token compression', 'GPT-4o', 'Claude', 'Gemini', 'prompt engineering'],
  openGraph: {
    title: 'Ottr — AI Prompt Optimizer',
    description: 'Write better prompts. Save more tokens. Cut AI costs.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
