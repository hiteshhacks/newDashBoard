"use client"

import { useEffect, useState } from "react"
import { fetchStocks } from "../../service/stocks"
import ScrollingStockCard from "./ScrollingStockCard"
import StockDetailsModal from "./StockDetailsModal"
import type { Stock } from "../../types/stocks"

export default function ScrollingStocks() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadStocks = async () => {
      try {
        setIsLoading(true)
        const data = await fetchStocks()
        setStocks(data)
      } catch (err) {
        console.error("Failed to fetch stocks:", err)
        setError("Failed to load stocks")
      } finally {
        setIsLoading(false)
      }
    }

    loadStocks()
  }, [])

  if (isLoading) {
    return (
      <div className="w-full overflow-hidden bg-zinc-950 py-8">
        <div className="flex gap-6 px-6 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-80 h-40 bg-zinc-900 rounded-2xl"></div>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full bg-zinc-950 py-8">
        <div className="px-6 text-center text-red-400">{error}</div>
      </div>
    )
  }

  return (
    <div className="w-full overflow-hidden bg-zinc-950 py-8">
      <div className="flex animate-scroll gap-6 px-6">
        {[...stocks, ...stocks].map((stock, index) => (
          <div key={`${stock.ticker}-${index}`} className="flex-shrink-0 w-80">
            <ScrollingStockCard stock={stock} onClick={() => setSelectedTicker(stock.ticker)} />
          </div>
        ))}
      </div>

      {selectedTicker && <StockDetailsModal ticker={selectedTicker} onClose={() => setSelectedTicker(null)} />}

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}
