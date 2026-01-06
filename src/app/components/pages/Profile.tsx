import { User, Mail, Phone, Calendar, Target, Shield, Bookmark, Eye, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { motion } from 'motion/react';

interface ProfileProps {
  userData: any;
  onNavigate: (page: string) => void;
}

export function Profile({ userData, onNavigate }: ProfileProps) {
  const profileSections = [
    {
      title: 'Personal Information',
      items: [
        { icon: User, label: 'Name', value: userData.name || 'Srushti' },
        { icon: Mail, label: 'Email', value: userData.email || 'srushti@finvise.com' },
        { icon: Phone, label: 'Phone', value: `${userData.countryCode || '+91'} ${userData.phone || '9876543210'}` },
        { icon: Calendar, label: 'Date of Birth', value: userData.dob || 'Jan 15, 1995' },
      ],
    },
    {
      title: 'Financial Profile',
      items: [
        { icon: Target, label: 'Primary Goal', value: userData.goal || 'Wealth Creation' },
        { icon: Shield, label: 'Risk Appetite', value: userData.riskAppetite || 'Medium' },
        { icon: Target, label: 'Investment Horizon', value: '5-10 years' },
      ],
    },
  ];

  const quickActions = [
    { icon: Target, label: 'Goals', action: () => onNavigate('goals') },
    { icon: Bookmark, label: 'Saved News', action: () => onNavigate('saved-news'), count: 12 },
    { icon: Eye, label: 'Watchlist', action: () => onNavigate('watchlist'), count: 8 },
    { icon: SettingsIcon, label: 'Settings', action: () => onNavigate('settings') },
  ];

  return (
    <div className="p-4 md:p-6 pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#121216] to-[#1a1a1e] rounded-2xl border border-[rgba(212,175,55,0.3)] p-6 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#f4d03f] flex items-center justify-center ring-4 ring-[rgba(212,175,55,0.2)]">
            <span className="text-3xl">
              {userData.name ? userData.name.charAt(0).toUpperCase() : 'S'}
            </span>
          </div>
          <div className="flex-1">
            <h1 className="text-white mb-1">{userData.name || 'Srushti'}</h1>
            <p className="text-[#D4AF37]">FinVise ID: FV{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[rgba(212,175,55,0.2)]">
          <div className="text-center">
            <p className="text-2xl text-[#D4AF37] mb-1">₹2.78L</p>
            <p className="text-xs text-gray-400">Portfolio Value</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-[#2ECC71] mb-1">+16%</p>
            <p className="text-xs text-gray-400">Overall Return</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-white mb-1">5</p>
            <p className="text-xs text-gray-400">Active Goals</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {quickActions.map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={action.action}
            className="relative bg-[#121216] rounded-xl border border-[rgba(212,175,55,0.2)] p-4 hover:border-[#D4AF37] transition-all group"
          >
            {action.count && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-xs text-[#0B0B0E]">{action.count}</span>
              </div>
            )}
            <action.icon className="w-6 h-6 text-[#D4AF37] mb-2 group-hover:scale-110 transition-transform" />
            <p className="text-sm text-white">{action.label}</p>
          </motion.button>
        ))}
      </div>

      {/* Profile Sections */}
      {profileSections.map((section, sectionIndex) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: sectionIndex * 0.1 }}
          className="bg-[#121216] rounded-xl border border-[rgba(212,175,55,0.2)] p-6 mb-4"
        >
          <h3 className="text-[#D4AF37] mb-4">{section.title}</h3>
          <div className="space-y-3">
            {section.items.map((item) => (
              <div key={item.label} className="flex items-center gap-3 py-2">
                <div className="w-10 h-10 rounded-lg bg-[rgba(212,175,55,0.1)] flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className="text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Linked Accounts */}
      <div className="bg-[#121216] rounded-xl border border-[rgba(212,175,55,0.2)] p-6 mb-4">
        <h3 className="text-[#D4AF37] mb-4">Linked Accounts</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <span className="text-xl">🏦</span>
              </div>
              <div>
                <p className="text-white">HDFC Bank</p>
                <p className="text-xs text-gray-500">****1234</p>
              </div>
            </div>
            <div className="text-xs text-[#2ECC71]">● Active</div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <span className="text-xl">📱</span>
              </div>
              <div>
                <p className="text-white">UPI ID</p>
                <p className="text-xs text-gray-500">user@okhdfc</p>
              </div>
            </div>
            <div className="text-xs text-[#2ECC71]">● Active</div>
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <Button
        onClick={() => onNavigate('login')}
        variant="outline"
        className="w-full border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C]/10"
      >
        <LogOut className="w-4 h-4 mr-2" />
        Logout
      </Button>
    </div>
  );
}
