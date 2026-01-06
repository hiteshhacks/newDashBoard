"use client"

import { useState } from "react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface StockDetailsPageProps {
  ticker: string
  onClose: () => void
}

// Dummy data - replace with real data later
const getDummyCompanyData = (ticker: string) => ({
  name: "Reliance Industries Limited",
  currency: "INR",
  founded: 1957,
  ceo: "Mukesh Dhirubhai Ambani",
  website: "ril.com",
  about:
    "Reliance Industries Ltd. engages in hydrocarbon exploration and production, petroleum refining and marketing, petrochemicals, retail, and telecommunications. It operates through the following segments: Oil to Chemicals (O2C), Oil & Gas, Retail, and Jio.",

  keyFacts: {
    marketCap: "21.10T",
    dividendYield: "0.35%",
    peRatio: "25.37",
    eps: "61.41",
    employees: "340,000",
  },

  valuation: {
    summary: [
      { name: "Market Cap", value: 21.1, fill: "#8884d8" },
      { name: "Net Income", value: 3.2, fill: "#82ca9d" },
      { name: "Revenue", value: 8.5, fill: "#ffc658" },
    ],
    ratios: [
      { quarter: "Q2 24", pe: 2.1, ps: 1.85 },
      { quarter: "Q3 24", pe: 1.95, ps: 1.8 },
    ],
  },

  ownership: [
    { name: "Free Float Shares", value: 6.79, percentage: 50.14, fill: "#ffa726" },
    { name: "Closely Held Shares", value: 6.75, percentage: 49.86, fill: "#42a5f5" },
  ],

  capitalStructure: [
    { name: "Market cap", value: 21.1, fill: "#66bb6a" },
    { name: "Debt", value: 3.75, fill: "#ffa726" },
    { name: "Minority interest", value: 1.73, fill: "#29b6f6" },
    { name: "Cash & equivalents", value: 2.24, fill: "#ec407a" },
    { name: "Enterprise value", value: 24.34, fill: "#42a5f5" },
  ],

  performance: [
    { period: "Q2 24", revenue: 280, netIncome: 35, margin: 10.3 },
    { period: "Q3 24", revenue: 290, netIncome: 29, margin: 10.0 },
    { period: "Q4 24", revenue: 310, netIncome: 32, margin: 10.3 },
    { period: "Q1 25", revenue: 320, netIncome: 35, margin: 10.9 },
    { period: "Q2 25", revenue: 305, netIncome: 31, margin: 10.2 },
  ],

  revenueToProfitConversion: [
    { category: "Revenue", value: 280, fill: "#66bb6a" },
    { category: "COGS", value: 180, fill: "#ffa726" },
    { category: "Gross profit", value: 100, fill: "#42a5f5" },
    { category: "Expenses & adjustments", value: 65, fill: "#ec407a" },
    { category: "Net Income", value: 35, fill: "#ab47bc" },
  ],

  chartData: [
    { time: "09:30", price: 1549.8 },
    { time: "10:00", price: 1551.2 },
    { time: "10:30", price: 1548.5 },
    { time: "11:00", price: 1552.0 },
    { time: "11:30", price: 1555.3 },
    { time: "12:00", price: 1553.8 },
    { time: "12:30", price: 1558.2 },
    { time: "13:00", price: 1560.5 },
    { time: "13:30", price: 1557.9 },
    { time: "14:00", price: 1562.4 },
  ],
})

export default function StockDetailsPage({ ticker, onClose }: StockDetailsPageProps) {
  const data = getDummyCompanyData(ticker)
  const [selectedTab, setSelectedTab] = useState<
    "overview" | "statements" | "statistics" | "dividends" | "earnings" | "revenue"
  >("overview")

  const tabs = ["Overview", "Statements", "Statistics", "Dividends", "Earnings", "Revenue"]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 overflow-y-auto">
      <div className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-950 border-b border-zinc-800 z-40">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-sm">
                {ticker.charAt(0)}
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">{data.name}</h1>
                <p className="text-xs text-zinc-400">Financials</p>
              </div>
            </div>
            <button onClick={onClose} className="text-zinc-400 hover:text-white text-2xl">
              ×
            </button>
          </div>

          {/* Tabs */}
          <div className="max-w-7xl mx-auto px-6 flex gap-4 border-t border-zinc-800 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab.toLowerCase().replace(" ", "") as any)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  selectedTab === tab.toLowerCase().replace(" ", "")
                    ? "border-yellow-500 text-white"
                    : "border-transparent text-zinc-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {selectedTab === "overview" && (
            <div className="space-y-12">
              {/* Chart Section */}
              <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">{ticker} Trading Chart</h2>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={data.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="time" stroke="#666" />
                    <YAxis stroke="#666" domain={["dataMin - 5", "dataMax + 5"]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#222",
                        border: "1px solid #444",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Line type="monotone" dataKey="price" stroke="#fbbf24" dot={false} strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Key Facts Section */}
              <div>
                <h2 className="text-xl font-bold text-white mb-6">Key facts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Market capitalization</p>
                    <p className="text-2xl font-bold text-white">{data.keyFacts.marketCap}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Dividend yield (indicated)</p>
                    <p className="text-2xl font-bold text-white">{data.keyFacts.dividendYield}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Price to earnings Ratio (TTM)</p>
                    <p className="text-2xl font-bold text-white">{data.keyFacts.peRatio}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Basic EPS (TTM)</p>
                    <p className="text-2xl font-bold text-white">{data.keyFacts.eps}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Founded</p>
                    <p className="text-2xl font-bold text-white">{data.founded}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Employees (FY)</p>
                    <p className="text-2xl font-bold text-white">{data.keyFacts.employees}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">CEO</p>
                    <p className="text-sm font-bold text-white">{data.ceo}</p>
                  </div>
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
                    <p className="text-xs text-zinc-400 mb-2">Website</p>
                    <a
                      href={`https://${data.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-blue-400 hover:text-blue-300"
                    >
                      {data.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* About Section */}
              <div>
                <h3 className="text-lg font-bold text-white mb-3">About</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{data.about}</p>
              </div>

              {/* Valuation & Financial Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Ownership */}
                <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                  <h3 className="text-lg font-bold text-white mb-6">Ownership</h3>
                  <div className="flex items-center justify-center mb-6">
                    <ResponsiveContainer width={200} height={200}>
                      <PieChart>
                        <Pie
                          data={data.ownership}
                          cx={100}
                          cy={100}
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {data.ownership.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2">
                    {data.ownership.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-zinc-400">
                          <span
                            className="inline-block w-3 h-3 rounded-full mr-2"
                            style={{ backgroundColor: item.fill }}
                          ></span>
                          {item.name}
                        </span>
                        <span className="text-white font-semibold">{item.percentage.toFixed(2)}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capital Structure */}
                <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                  <h3 className="text-lg font-bold text-white mb-6">Capital structure</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={data.capitalStructure}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis
                        dataKey="name"
                        stroke="#666"
                        angle={-45}
                        textAnchor="end"
                        height={80}
                        interval={0}
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#222",
                          border: "1px solid #444",
                          borderRadius: "8px",
                          color: "#fff",
                        }}
                      />
                      <Bar dataKey="value" fill="#8884d8" radius={[8, 8, 0, 0]}>
                        {data.capitalStructure.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Growth and Profitability */}
              <div>
                <h2 className="text-xl font-bold text-white mb-4">Growth and Profitability</h2>
                <p className="text-sm text-zinc-400 mb-6">Company's recent performance and margins</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Performance</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={data.performance}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="period" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#222",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="#42a5f5" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="netIncome" fill="#66bb6a" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Revenue to profit conversion</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={[
                          data.revenueToProfitConversion[0],
                          data.revenueToProfitConversion[2],
                          data.revenueToProfitConversion[4],
                        ]}
                        layout="vertical"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis type="number" stroke="#666" />
                        <YAxis dataKey="category" type="category" stroke="#666" width={120} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#222",
                            border: "1px solid #444",
                            borderRadius: "8px",
                            color: "#fff",
                          }}
                        />
                        <Bar dataKey="value" fill="#8884d8" radius={[0, 8, 8, 0]}>
                          {[
                            data.revenueToProfitConversion[0],
                            data.revenueToProfitConversion[2],
                            data.revenueToProfitConversion[4],
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other tabs - placeholder content */}
          {selectedTab !== "overview" && (
            <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-8 text-center">
              <p className="text-zinc-400">
                Content for {tabs[tabs.findIndex((t) => t.toLowerCase().replace(" ", "") === selectedTab)]} tab will be
                displayed here
              </p>
              <p className="text-sm text-zinc-500 mt-2">Replace with real data from your API</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
