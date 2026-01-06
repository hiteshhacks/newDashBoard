import { useState } from 'react';
import { Play, Clock, BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { motion } from 'motion/react';

interface LearnProps {
  onNavigate: (page: string) => void;
}

export function Learn({ onNavigate }: LearnProps) {
  const categories = ['All', 'Stocks', 'Mutual Funds', 'Crypto', 'Basics'];
  const [activeCategory, setActiveCategory] = useState('All');

  const videos = [
    {
      id: 1,
      title: 'Introduction to Stock Market',
      duration: '12:34',
      category: 'Stocks',
      progress: 0,
      thumbnail: '📈',
    },
    {
      id: 2,
      title: 'Understanding Mutual Funds',
      duration: '15:20',
      category: 'Mutual Funds',
      progress: 45,
      thumbnail: '📊',
    },
    {
      id: 3,
      title: 'Cryptocurrency Basics',
      duration: '18:45',
      category: 'Crypto',
      progress: 0,
      thumbnail: '🪙',
    },
    {
      id: 4,
      title: 'SIP vs Lump Sum Investment',
      duration: '10:15',
      category: 'Basics',
      progress: 100,
      thumbnail: '💰',
    },
    {
      id: 5,
      title: 'Risk Management Strategies',
      duration: '14:30',
      category: 'Basics',
      progress: 20,
      thumbnail: '🛡️',
    },
    {
      id: 6,
      title: 'Dividend Investing Explained',
      duration: '16:00',
      category: 'Stocks',
      progress: 0,
      thumbnail: '💵',
    },
  ];

  return (
    <div className="p-4 md:p-6 pb-24">
      <div className="mb-6">
        <h1 className="text-white mb-2">Learn</h1>
        <p className="text-gray-400">Master finance with expert video lectures</p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg transition-all ${
              activeCategory === category
                ? 'bg-[#D4AF37] text-[#0B0B0E]'
                : 'bg-[#121216] text-gray-400 border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-xl border border-[rgba(212,175,55,0.2)] overflow-hidden hover:border-[#D4AF37] transition-all group cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative h-40 bg-gradient-to-br from-[#1a1a1e] to-[#0B0B0E] flex items-center justify-center">
              <span className="text-6xl">{video.thumbnail}</span>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37] flex items-center justify-center">
                  <Play className="w-8 h-8 text-[#0B0B0E] ml-1" />
                </div>
              </div>
              {video.progress > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1a1a1e]">
                  <div
                    className="h-full bg-[#D4AF37]"
                    style={{ width: `${video.progress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="text-white mb-2">{video.title}</h3>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{video.duration}</span>
                </div>
                <span className="text-[#D4AF37]">{video.category}</span>
              </div>
              {video.progress > 0 && video.progress < 100 && (
                <p className="text-xs text-gray-500 mt-2">{video.progress}% completed</p>
              )}
              {video.progress === 100 && (
                <p className="text-xs text-[#2ECC71] mt-2">✓ Completed</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ask FinAI */}
      <div className="mt-8 bg-gradient-to-r from-[#D4AF37]/10 to-transparent rounded-xl border border-[#D4AF37] p-6">
        <div className="flex items-start gap-3">
          <BookOpen className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-[#D4AF37] mb-2">Have Questions?</h3>
            <p className="text-gray-400 mb-4">Ask FinAI about any topic from these videos</p>
            <Button
              onClick={() => onNavigate('finai')}
              className="bg-[#D4AF37] text-[#0B0B0E] hover:bg-[#c9a233]"
            >
              Ask FinAI
            </Button>
          </div>
        </div>
      </div>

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
  );
}
