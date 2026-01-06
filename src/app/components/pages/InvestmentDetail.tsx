"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "../ui/button"
import { motion } from "framer-motion" // Corrected import from motion/react to framer-motion
import { TradingViewWidget } from "../TradingViewWidget"
import TradingViewMarketSummary from "./TradingViewMarketSummary"
import TradingViewHeatmap from "./TradingViewHeatmap"




interface InvestmentDetailProps {
  investmentType: string
  onBack: () => void
}

export function InvestmentDetail({ investmentType, onBack }: InvestmentDetailProps) {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#0B0B0E]/95 backdrop-blur-sm border-b border-[rgba(212,175,55,0.2)] p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <Button onClick={onBack} variant="ghost" className="text-[#D4AF37] hover:bg-[#D4AF37]/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-white text-2xl font-bold">{investmentType}</h1>
          <div className="w-10" />
        </div>
      </div>

      {/* Content */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-4 md:p-6">
         
   {investmentType === "Stocks" && (
  <div className="space-y-8">
    {/* Market Quotes */}
    <div>
      <h2 className="text-[#D4AF37] mb-4 text-xl">Market Quotes</h2>
      <p className="text-gray-400 mb-4">
        Live market prices and indices from around the world
      </p>
      <TradingViewWidget />
    </div>

    {/* Market Summary */}
    <div>
      <h2 className="text-[#D4AF37] mb-4 text-xl">Market Summary</h2>
      <TradingViewMarketSummary />
    </div>

    {/* Stock Heatmap */}
    <div>
      <h2 className="text-[#D4AF37] mb-4 text-xl">Stock Heatmap</h2>
      <TradingViewHeatmap />
    </div>
  </div>
)}


        {investmentType !== "Stocks" && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">
              {investmentType === "Mutual Funds" && "📊"}
              {investmentType === "ETFs" && "📉"}
              {investmentType === "Gold" && "✨"}
              {investmentType === "Bonds" && "🏦"}
              {investmentType === "Crypto" && "🪙"}
              {investmentType === "Global Equity" && "🌍"}
              {investmentType === "REITs" && "🏢"}
              {investmentType === "AI-Powered Goals" && "🤖"}
            </div>
            <h2 className="text-white text-2xl mb-2">{investmentType}</h2>
            <p className="text-gray-400">Detailed analytics and information coming soon</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
