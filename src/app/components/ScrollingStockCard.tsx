"use client"

import type { Stock } from "../../types/stocks"

export default function StockCard({ stock, onClick }: { stock: Stock; onClick: () => void }) {
  const positive = stock.percent_change >= 0

  return (
    <div
      onClick={onClick}
      className="
        bg-zinc-900 
        rounded-2xl 
        p-6 
        border 
        border-yellow-500/60
        shadow-[0_0_25px_rgba(234,179,8,0.15)]
        hover:border-yellow-400
        transition
        cursor-pointer
        hover:shadow-[0_0_35px_rgba(234,179,8,0.25)]
        hover:scale-105
      "
    >
      <h3 className="text-lg font-semibold text-yellow-400">{stock.ticker}</h3>

      <p className="text-sm text-yellow-500/80">{stock.company}</p>

      <div className="mt-4">
        <p className="text-3xl font-bold text-white-300">₹{stock.price}</p>

        <span className={`text-sm ${positive ? "text-green-400" : "text-red-400"}`}>
          {positive ? "+" : ""}
          {stock.net_change} ({stock.percent_change}%)
        </span>
      </div>

      <div className="mt-4 flex justify-between text-sm text-zinc-400">
        <div>
          Volume
          <p className="text-white">{(stock.volume / 1e6).toFixed(1)}M</p>
        </div>
        <div>
          High
          <p className="text-white">₹{stock.high}</p>
        </div>
      </div>
    </div>
  )
}
