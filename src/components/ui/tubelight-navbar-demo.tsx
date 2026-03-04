import { Sparkles, Code, Smartphone, Terminal, CreditCard } from "lucide-react"
import { NavBar } from "@/components/ui/tubelight-navbar"

export function NavBarDemo() {
  const navItems = [
    { name: "Features", url: "#features", icon: Sparkles },
    { name: "Extension", url: "/extension", icon: Code, badge: true },
    { name: "Mobile", url: "/app", icon: Smartphone, badge: true },
    { name: "API", url: "/api-docs", icon: Terminal, badge: true },
    { name: "Pricing", url: "#pricing", icon: CreditCard },
  ]

  return <NavBar items={navItems} />
}