"use client"

import { TrendingUp, PieChart, Bitcoin, Landmark, Globe, HomeIcon, Bot } from "lucide-react"
import { Button } from "../ui/button"
import { motion } from "motion/react"

interface InvestmentsProps {
  onNavigate: (page: string, investmentType?: string) => void
}

export function Investments({ onNavigate }: InvestmentsProps) {
  const categories = [
    {
      icon: TrendingUp,
      title: "Stocks",
      description: "Live market prices with risk analysis",
      color: "#D4AF37",
    },
    {
      icon: PieChart,
      title: "Mutual Funds",
      description: "SIP calculator & historical returns",
      color: "#2ECC71",
    },
    {
      icon: TrendingUp,
      title: "ETFs",
      description: "Index-based & sector ETFs",
      color: "#3b82f6",
    },
    {
      icon: TrendingUp,
      title: "Commodities",
      description: "Digital gold & sovereign bonds",
      color: "#f59e0b",
    },
    {
      icon: Landmark,
      title: "Bonds",
      description: "Government & corporate bonds",
      color: "#8b5cf6",
    },
    {
      icon: Bitcoin,
      title: "Crypto",
      description: "Top cryptocurrencies with risk warnings",
      color: "#f97316",
    },
    {
      icon: Globe,
      title: "Global Equity",
      description: "US, EU & emerging markets",
      color: "#06b6d4",
    },
    {
      icon: HomeIcon,
      title: "REITs",
      description: "Real estate investment trusts",
      color: "#ec4899",
    },
    {
      icon: Bot,
      title: "AI-Powered Goals",
      description: "Personalized financial planning",
      color: "#D4AF37",
      featured: true,
    },
  ]

  return (
    <div className="p-4 md:p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-white mb-2">Investments</h1>
        <p className="text-gray-400">Explore investment opportunities across asset classes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <button
              onClick={() => onNavigate("investment-detail", category.title)}
              className={`w-full text-left bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-xl border p-6 hover:scale-105 transition-all group ${
                category.featured
                  ? "border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  : "border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]"
              }`}
            >
              {category.featured && (
                <div className="mb-2">
                  <span className="text-xs bg-[#D4AF37] text-[#0B0B0E] px-2 py-1 rounded-full">🔥 Featured</span>
                </div>
              )}
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <category.icon className="w-6 h-6" style={{ color: category.color }} />
              </div>
              <h3 className="text-white mb-2">{category.title}</h3>
              <p className="text-sm text-gray-400">{category.description}</p>
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-xl border border-[#D4AF37] p-6">
        <h3 className="text-[#D4AF37] mb-2">Need Help?</h3>
        <p className="text-gray-400 mb-4">Ask FinAI to create a personalized investment plan</p>
        <Button onClick={() => onNavigate("finai")} className="bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]">
          Talk to FinAI
        </Button>
      </div>
    </div>
  )
}
