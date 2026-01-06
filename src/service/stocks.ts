import axios from "axios"
import type { Stock } from "../types/market/stocks";

const API_KEY = import.meta.env.VITE_INDIAN_API_KEY
const URL = "https://stock.indianapi.in/NSE_most_active"

export async function fetchStocks(): Promise<Stock[]> {
  const res = await axios.get(URL, {
    headers: {
      "X-Api-Key": API_KEY,
    },
    timeout: 10000,
  })

  return res.data
}
