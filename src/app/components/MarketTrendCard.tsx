import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketTrendCardProps {
  type: 'stocks' | 'mutual-funds' | 'crypto' | 'etfs';
  data: { value: number }[];
  change: number;
  onClick: () => void;
}

export function MarketTrendCard({ type, data, change, onClick }: MarketTrendCardProps) {
  const isPositive = change >= 0;
  const color = isPositive ? '#2ECC71' : '#E74C3C';

  const labels: Record<string, string> = {
    stocks: 'Stocks',
    'mutual-funds': 'Mutual Funds',
    crypto: 'Crypto',
    etfs: 'ETFs',
  };

  const emojis: Record<string, string> = {
    stocks: '📈',
    'mutual-funds': '📊',
    crypto: '🪙',
    etfs: '📉',
  };

  return (
    <button
      onClick={onClick}
      className="group relative bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-xl border border-[rgba(212,175,55,0.2)] p-4 hover:border-[#D4AF37] transition-all hover:shadow-lg hover:shadow-[rgba(212,175,55,0.2)] min-w-[200px]"
    >
      {/* Hover Label */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-sm text-[#D4AF37] whitespace-nowrap">
          {labels[type]}
        </span>
      </div>

      {/* Emoji Icon */}
      <div className="text-3xl mb-2">
        {emojis[type]}
      </div>

      {/* Chart */}
      <div className="h-24 mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Change Percentage */}
      <div className="flex items-center justify-center gap-1">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-[#2ECC71]" />
        ) : (
          <TrendingDown className="w-4 h-4 text-[#E74C3C]" />
        )}
        <span className={`${isPositive ? 'text-[#2ECC71]' : 'text-[#E74C3C]'}`}>
          {isPositive ? '+' : ''}{change.toFixed(2)}%
        </span>
      </div>
    </button>
  );
}
