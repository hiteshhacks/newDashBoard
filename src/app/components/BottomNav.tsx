import { Home, TrendingUp, Bot, GraduationCap, User } from 'lucide-react';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const navItems = [
    { icon: Home, label: 'Dashboard', page: 'dashboard' },
    { icon: TrendingUp, label: 'Investments', page: 'investments' },
    { icon: Bot, label: 'FinAI', page: 'finai' },
    { icon: GraduationCap, label: 'Learn', page: 'learn' },
    { icon: User, label: 'Profile', page: 'profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#121216] border-t border-[rgba(212,175,55,0.2)] z-40">
      <div className="flex items-center justify-around max-w-2xl mx-auto px-4 py-2">
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          const Icon = item.icon;
          
          return (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className="flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all group relative"
            >
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]" />
              )}
              
              {/* Icon */}
              <div className={`p-2 rounded-lg transition-all ${
                isActive 
                  ? 'bg-[rgba(212,175,55,0.2)] shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                  : 'group-hover:bg-[rgba(212,175,55,0.1)]'
              }`}>
                <Icon 
                  className={`w-5 h-5 ${
                    isActive ? 'text-[#D4AF37]' : 'text-gray-400 group-hover:text-[#D4AF37]'
                  } transition-colors`}
                />
              </div>
              
              {/* Label */}
              <span className={`text-xs ${
                isActive ? 'text-[#D4AF37]' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
