import { useEffect, useState } from "react"
import { fetchStocks } from "../../../service/market3/stocks"
import type { Stock } from "../../../types/market/stocks"
import StockCard from "./abc"

export default function RealtimeStocks() {
  const [stocks, setStocks] = useState<Stock[]>([])

  useEffect(() => {
    fetchStocks().then((data) => setStocks(data.slice(0, 6)))
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {stocks.map((s) => (
        <StockCard key={s.ticker} stock={s} />
      ))}
    </div>
  )
}
