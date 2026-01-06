import { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUp, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface NewsItem {
  id: number;
  headline: string;
  source: string;
  time: string;
  impact: 'bullish' | 'bearish' | 'neutral';
  category: string;
}

interface SwipeableNewsCardProps {
  news: NewsItem[];
  onSwipeRight: (newsItem: NewsItem) => void;
  onSwipeLeft: (newsItem: NewsItem) => void;
  onSwipeUp: (newsItem: NewsItem) => void;
}

export function SwipeableNewsCard({ news, onSwipeRight, onSwipeLeft, onSwipeUp }: SwipeableNewsCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | 'up' | null>(null);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    
    if (Math.abs(info.offset.y) > swipeThreshold && info.offset.y < 0) {
      // Swipe up
      setExitDirection('up');
      setTimeout(() => {
        onSwipeUp(news[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        setExitDirection(null);
      }, 200);
    } else if (info.offset.x > swipeThreshold) {
      // Swipe right
      setExitDirection('right');
      setTimeout(() => {
        onSwipeRight(news[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        setExitDirection(null);
      }, 200);
    } else if (info.offset.x < -swipeThreshold) {
      // Swipe left
      setExitDirection('left');
      setTimeout(() => {
        onSwipeLeft(news[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        setExitDirection(null);
      }, 200);
    }
  };

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);

  if (currentIndex >= news.length) {
    return (
      <div className="relative h-[400px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-2">No more news</p>
          <button
            onClick={() => setCurrentIndex(0)}
            className="text-[#D4AF37] hover:underline"
          >
            Restart
          </button>
        </div>
      </div>
    );
  }

  const currentNews = news[currentIndex];
  const nextNews = news[currentIndex + 1];

  return (
    <div className="relative h-[450px] w-full max-w-md mx-auto">
      {/* Instructions */}
      <div className="absolute -top-12 left-0 right-0 flex justify-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          <span>Skip</span>
        </div>
        <div className="flex items-center gap-1">
          <ArrowRight className="w-4 h-4" />
          <span>Save</span>
        </div>
        <div className="flex items-center gap-1">
          <ArrowUp className="w-4 h-4" />
          <span>Ask AI</span>
        </div>
      </div>

      {/* Card Stack */}
      <div className="relative w-full h-full">
        {/* Next Card (Background) */}
        {nextNews && (
          <div className="absolute inset-0 bg-[#121216] rounded-2xl border border-[rgba(212,175,55,0.2)] shadow-xl scale-95 opacity-50" />
        )}

        {/* Current Card */}
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          onDragEnd={handleDragEnd}
          style={{ x, y, rotate }}
          animate={exitDirection ? {
            x: exitDirection === 'left' ? -500 : exitDirection === 'right' ? 500 : 0,
            y: exitDirection === 'up' ? -500 : 0,
            opacity: 0,
            transition: { duration: 0.3 }
          } : {}}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <div className="w-full h-full bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-2xl border border-[rgba(212,175,55,0.3)] shadow-2xl overflow-hidden">
            {/* Gold Accent Bar */}
            <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            
            <div className="p-6 h-full flex flex-col">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-400">{currentNews.source}</span>
                    <span className="text-xs text-gray-600">•</span>
                    <span className="text-sm text-gray-500">{currentNews.time}</span>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs bg-[rgba(212,175,55,0.1)] text-[#D4AF37] border border-[rgba(212,175,55,0.3)]">
                    {currentNews.category}
                  </span>
                </div>
                <div>
                  {currentNews.impact === 'bullish' && (
                    <div className="flex items-center gap-1 text-[#2ECC71] bg-[rgba(46,204,113,0.1)] px-2 py-1 rounded">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-xs">Bullish</span>
                    </div>
                  )}
                  {currentNews.impact === 'bearish' && (
                    <div className="flex items-center gap-1 text-[#E74C3C] bg-[rgba(231,76,60,0.1)] px-2 py-1 rounded">
                      <TrendingDown className="w-4 h-4" />
                      <span className="text-xs">Bearish</span>
                    </div>
                  )}
                  {currentNews.impact === 'neutral' && (
                    <div className="flex items-center gap-1 text-gray-400 bg-[rgba(156,163,175,0.1)] px-2 py-1 rounded">
                      <Minus className="w-4 h-4" />
                      <span className="text-xs">Neutral</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Headline */}
              <div className="flex-1 flex items-center">
                <h3 className="text-white leading-relaxed">
                  {currentNews.headline}
                </h3>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-center gap-8 pt-4 border-t border-[rgba(212,175,55,0.1)]">
                <div className="text-center">
                  <ArrowLeft className="w-6 h-6 text-gray-500 mx-auto mb-1" />
                  <p className="text-xs text-gray-500">Skip</p>
                </div>
                <div className="text-center">
                  <ArrowRight className="w-6 h-6 text-[#D4AF37] mx-auto mb-1" />
                  <p className="text-xs text-[#D4AF37]">Save</p>
                </div>
                <div className="text-center">
                  <ArrowUp className="w-6 h-6 text-blue-400 mx-auto mb-1" />
                  <p className="text-xs text-blue-400">Ask AI</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Card Counter */}
      <div className="absolute -bottom-8 left-0 right-0 text-center text-sm text-gray-500">
        {currentIndex + 1} / {news.length}
      </div>
    </div>
  );
}
