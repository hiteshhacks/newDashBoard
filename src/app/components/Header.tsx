import { useState } from 'react';
import { Search, Bell, Palette, Menu, X, User, Settings, Target, Calculator, PiggyBank, CreditCard, BookOpen, LifeBuoy, LogOut, TrendingUp, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  userName: string;
  onNavigate: (page: string) => void;
  currentTheme: 'light' | 'dark' | 'default';
  onThemeChange: (theme: 'light' | 'dark' | 'default') => void;
}

export function Header({ userName, onNavigate, currentTheme, onThemeChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { icon: User, label: 'Profile', action: () => onNavigate('profile') },
    { icon: Settings, label: 'Settings', action: () => onNavigate('settings') },
    { icon: Target, label: 'Goals', action: () => onNavigate('goals') },
    { icon: FileText, label: 'Financial Planner', action: () => onNavigate('planner') },
    { icon: Calculator, label: 'EMI Calculator', action: () => onNavigate('emi-calculator') },
    { icon: CreditCard, label: 'Debt Calculator', action: () => onNavigate('debt-calculator') },
    { icon: PiggyBank, label: 'SIP Calculator', action: () => onNavigate('sip-calculator') },
    { icon: TrendingUp, label: 'Tax Calculator', action: () => onNavigate('tax-calculator') },
    { icon: BookOpen, label: 'Saved News', action: () => onNavigate('saved-news') },
    { icon: BookOpen, label: 'Watchlist', action: () => onNavigate('watchlist') },
    { icon: LifeBuoy, label: 'Help & Support', action: () => onNavigate('help') },
    { icon: LogOut, label: 'Logout', action: () => onNavigate('login') },
  ];

  const handleMenuClick = (action: () => void) => {
    action();
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[rgba(212,175,55,0.2)] bg-[#0B0B0E]/95 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          {/* Left - Logo & Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#f4d03f] flex items-center justify-center">
                  <span className="font-bold text-[#0B0B0E]">F</span>
                </div>
                <span className="font-bold text-white hidden sm:block">FinVise</span>
              </div>
            </button>
          </div>

          {/* Center - Welcome */}
          <div className="hidden md:block">
            <h2 className="text-white">
              Welcome, <span className="text-[#D4AF37] border-b-2 border-[#D4AF37]">{userName}</span> 👋
            </h2>
          </div>

          {/* Right - Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[#D4AF37] hover:bg-[rgba(212,175,55,0.1)]"
            >
              <Search className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setThemeOpen(!themeOpen)}
              className="text-[#D4AF37] hover:bg-[rgba(212,175,55,0.1)]"
            >
              <Palette className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-[#D4AF37] hover:bg-[rgba(212,175,55,0.1)]"
            >
              <Bell className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[rgba(212,175,55,0.2)] overflow-hidden"
            >
              <div className="p-4">
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                  <Input
                    placeholder="Search stocks, mutual funds, news, crypto..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-[#121216] border-[rgba(212,175,55,0.2)] text-white placeholder:text-gray-500"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Theme Selector */}
        <AnimatePresence>
          {themeOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[rgba(212,175,55,0.2)] overflow-hidden"
            >
              <div className="p-4">
                <div className="flex gap-2 justify-center max-w-md mx-auto">
                  <Button
                    onClick={() => {
                      onThemeChange('default');
                      setThemeOpen(false);
                    }}
                    variant={currentTheme === 'default' ? 'default' : 'outline'}
                    className={currentTheme === 'default' ? 'bg-[#D4AF37] text-[#0B0B0E]' : 'border-[#D4AF37] text-[#D4AF37]'}
                  >
                    Default
                  </Button>
                  <Button
                    onClick={() => {
                      onThemeChange('light');
                      setThemeOpen(false);
                    }}
                    variant={currentTheme === 'light' ? 'default' : 'outline'}
                    className={currentTheme === 'light' ? 'bg-[#D4AF37] text-[#0B0B0E]' : 'border-[#D4AF37] text-[#D4AF37]'}
                  >
                    Light
                  </Button>
                  <Button
                    onClick={() => {
                      onThemeChange('dark');
                      setThemeOpen(false);
                    }}
                    variant={currentTheme === 'dark' ? 'default' : 'outline'}
                    className={currentTheme === 'dark' ? 'bg-[#D4AF37] text-[#0B0B0E]' : 'border-[#D4AF37] text-[#D4AF37]'}
                  >
                    Dark
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Slide-Down Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ y: -400, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -400, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-16 left-0 right-0 z-50 bg-[#121216] border-b border-[rgba(212,175,55,0.2)] shadow-2xl max-h-[70vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#D4AF37]">Menu</h3>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-1">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => handleMenuClick(item.action)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[rgba(212,175,55,0.1)] text-white transition-colors group"
                    >
                      <item.icon className="w-5 h-5 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                      <span>{item.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
