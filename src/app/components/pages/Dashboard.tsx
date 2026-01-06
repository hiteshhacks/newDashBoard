"use client"
import RealtimeStocks from "../realtime-stocks/RealtimeStocks"
import ScrollingStocks from "../ScrollingStocks"

import { useState, useEffect } from "react"
import { Plus, TrendingUp } from "lucide-react"
import { Button } from "../ui/button"
import { SwipeableNewsCard } from "../SwipeableNewsCard"
import { NotificationToast } from "../NotificationToast"
import { motion } from "motion/react"

interface DashboardProps {
  onNavigate: (page: string) => void
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [showNotification, setShowNotification] = useState(false)
  const [portfolioDialogOpen, setPortfolioDialogOpen] = useState(false)

  // Auto-show notification after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 3000)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const financialSnapshot = [
    { label: "Invested", value: "₹2,40,000" },
    { label: "Current Value", value: "₹2,78,500" },
    { label: "Overall Gain", value: "+₹38,500", isGain: true },
    { label: "Risk Level", value: "Medium" },
  ]

  const trendData = {
    stocks: Array.from({ length: 20 }, (_, i) => ({ value: 100 + Math.random() * 50 + i * 2 })),
    "mutual-funds": Array.from({ length: 20 }, (_, i) => ({ value: 120 + Math.random() * 30 + i * 1.5 })),
    crypto: Array.from({ length: 20 }, (_, i) => ({ value: 80 + Math.random() * 60 - i * 0.5 })),
    etfs: Array.from({ length: 20 }, (_, i) => ({ value: 110 + Math.random() * 40 + i * 1.2 })),
  }

  const newsItems = [
    {
      id: 1,
      headline: "RBI holds repo rate steady at 6.5% amid inflation concerns, signals data-dependent approach",
      source: "Economic Times",
      time: "2 hours ago",
      impact: "neutral" as const,
      category: "Monetary Policy",
    },
    {
      id: 2,
      headline: "Nifty 50 rallies 2.3% as IT stocks surge on positive US tech earnings, FII inflows continue",
      source: "Moneycontrol",
      time: "4 hours ago",
      impact: "bullish" as const,
      category: "Market Movement",
    },
    {
      id: 3,
      headline: "Crude oil prices spike 5% on Middle East tensions, Indian rupee weakens to 83.2 against dollar",
      source: "Bloomberg",
      time: "6 hours ago",
      impact: "bearish" as const,
      category: "Commodities",
    },
    {
      id: 4,
      headline: "SEBI announces new framework for ESG ratings, mutual fund disclosures to be mandatory from Q2",
      source: "Mint",
      time: "8 hours ago",
      impact: "neutral" as const,
      category: "Regulation",
    },
    {
      id: 5,
      headline: "Gold reaches all-time high of ₹68,500/10g as investors seek safe-haven assets",
      source: "Financial Express",
      time: "10 hours ago",
      impact: "bullish" as const,
      category: "Precious Metals",
    },
  ]

  return (
    <div className="pb-24">
      {/* Notification Toast */}
      <NotificationToast
        show={showNotification}
        title="Market Alert"
        message="NIFTY 50 crosses 22,500 mark! 🚀"
        onClose={() => setShowNotification(false)}
      />

      {/* Market Update Section */}
      <section className="p-4 md:p-6">
        <div className="bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-2xl border border-[rgba(212,175,55,0.2)] p-6 shadow-xl">
          <h2 className="text-[#D4AF37] mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Market Update
          </h2>

          {/* Market Indices */}
          {/* <TradingViewHotlistsWidget /> */}

          {/* Portfolio Block */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-[#D4AF37]/10 to-[#D4AF37]/5 rounded-xl p-4 border border-[#D4AF37] mb-6 cursor-pointer mt-6"
            onClick={() => setPortfolioDialogOpen(true)}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white mb-1">Your Portfolio</h3>
                <p className="text-sm text-gray-400">Create your personalized investment portfolio</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center hover:scale-110 transition-transform">
                <Plus className="w-6 h-6 text-[#0B0B0E]" />
              </div>
            </div>
          </motion.div>

          {/* Financial Snapshot */}
          <div>
            <h3 className="text-white mb-4">Financial Snapshot</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {financialSnapshot.map((item) => (
                <div key={item.label} className="bg-[#0B0B0E]/50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className={`${item.isGain ? "text-[#2ECC71]" : "text-white"}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Market Trends */}
      <section className="px-4 md:px-6 mb-6">
        <section className="px-4 md:px-6 mb-6">
          <h2 className="text-[#D4AF37] mb-4">Live Market Snapshot</h2>
          <RealtimeStocks />
        </section>
        <h2 className="text-white mb-4">Market Trends</h2>
        <ScrollingStocks />
      </section>

      {/* Finance News */}
      <section className="px-4 md:px-6">
        <h2 className="text-white mb-8 text-center">Finance News</h2>
        <SwipeableNewsCard
          news={newsItems}
          onSwipeRight={(news) => console.log("Saved:", news.headline)}
          onSwipeLeft={(news) => console.log("Skipped:", news.headline)}
          onSwipeUp={(news) => {
            console.log("Ask AI about:", news.headline)
            onNavigate("finai")
          }}
        />
      </section>

      {/* Portfolio Creation Dialog */}
      {portfolioDialogOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#121216] rounded-2xl border border-[#D4AF37] p-6 max-w-md w-full"
          >
            <h2 className="text-[#D4AF37] mb-4">Create Portfolio</h2>
            <p className="text-gray-400 mb-6">
              Build your personalized investment portfolio with AI-powered recommendations.
            </p>
            <div className="space-y-3">
              <Button
                onClick={() => {
                  setPortfolioDialogOpen(false)
                  onNavigate("investments")
                }}
                className="w-full bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]"
              >
                Start Building
              </Button>
              <Button
                onClick={() => setPortfolioDialogOpen(false)}
                variant="outline"
                className="w-full border-[#D4AF37] text-[#D4AF37]"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}
