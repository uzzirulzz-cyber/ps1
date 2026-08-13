import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { Logo } from './logo';
import { 
  TrendingUp, 
  CandlestickChart, 
  Wallet, 
  ChevronDown, 
  Bell, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Star, 
  PieChart, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  History, 
  Settings, 
  ShieldCheck, 
  Users,
  Home,
  Palette,
  Sparkles,
  Globe
} from 'lucide-react';
import { View } from '../../types';
import { BehanceEmbedModal } from './behance-embed-modal';

export function Navbar() {
  const { user, view, navigate, logout, notificationsList, theme, setTheme, currencyUnit, setCurrencyUnit } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEmbedModal, setShowEmbedModal] = useState(false);

  const unreadCount = user ? notificationsList.filter(n => n.userId === user.id && !n.read).length : 0;

  const handleNav = (v: View) => {
    navigate(v);
    setMoreOpen(false);
    setProfileOpen(false);
    setMobileMenuOpen(false);
  };

  const primaryNavItems: { label: string; view: View; icon: React.ReactNode }[] = [
    { label: 'Home', view: 'home', icon: <Home className="w-4 h-4" /> },
    { label: 'Markets', view: 'markets', icon: <TrendingUp className="w-4 h-4" /> },
    { label: 'Trade', view: 'trade', icon: <CandlestickChart className="w-4 h-4" /> },
    { label: 'Wallet', view: 'wallet', icon: <Wallet className="w-4 h-4" /> },
  ];

  const secondaryNavItems: { label: string; view: View; icon: React.ReactNode }[] = [
    { label: 'Watchlist', view: 'watchlist', icon: <Star className="w-4 h-4 text-amber-400" /> },
    { label: 'Assets', view: 'assets', icon: <PieChart className="w-4 h-4 text-cyan-400" /> },
    { label: 'Deposit', view: 'deposit', icon: <ArrowDownToLine className="w-4 h-4 text-emerald-400" /> },
    { label: 'Withdraw', view: 'withdraw', icon: <ArrowUpFromLine className="w-4 h-4 text-rose-400" /> },
    { label: 'History', view: 'history', icon: <History className="w-4 h-4 text-blue-400" /> },
    { label: 'Profile', view: 'profile', icon: <User className="w-4 h-4 text-indigo-400" /> },
    { label: 'Notifications', view: 'notifications', icon: <Bell className="w-4 h-4 text-yellow-400" /> },
    { label: 'Settings', view: 'settings', icon: <Settings className="w-4 h-4 text-gray-400" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bx-glass border-b border-[#2196f3]/20 bg-[#050b18]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <button onClick={() => handleNav('home')} className="focus:outline-none flex items-center">
          <Logo size="md" showTagline />
        </button>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {primaryNavItems.map((item) => {
            const isActive = view === item.view;
            return (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#007bff]/20 text-[#00d2ff] border border-[#007bff]/40 shadow-[0_0_12px_rgba(0,123,255,0.25)]'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}

          {/* More Dropdown */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
            >
              More
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div 
                className="absolute top-full right-0 mt-2 w-52 rounded-xl bx-glass border border-[#2196f3]/30 p-2 shadow-2xl bg-[#0a1222] z-50 bx-fade-in"
                onMouseLeave={() => setMoreOpen(false)}
              >
                {secondaryNavItems.map((item) => (
                  <button
                    key={item.view}
                    onClick={() => handleNav(item.view)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-gray-200 hover:bg-[#007bff]/20 hover:text-white transition-colors"
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Auth / Balance / Profile Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          
          {/* Currency Unit Toggle */}
          <button
            onClick={() => setCurrencyUnit(currencyUnit === 'USDT' ? 'IDR' : 'USDT')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 text-xs font-mono font-bold text-gray-200 transition-all"
            title="Toggle Display Currency (USDT / IDR)"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            {currencyUnit === 'USDT' ? 'USDT ($)' : 'IDR (Rp)'}
          </button>

          {user ? (
            <>
              {/* Customer Balance or Staff Badge */}
              {user.role === 'CUSTOMER' ? (
                <button
                  onClick={() => handleNav('deposit')}
                  className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bx-glass-soft border border-[#00c853]/40 bg-[#00c853]/10 text-emerald-400 hover:border-[#00c853] transition-all"
                >
                  <span className="bx-pulse-dot" />
                  <span className="text-xs font-semibold text-gray-300">Balance:</span>
                  <span className="text-sm font-bold text-white tracking-wide">
                    {currencyUnit === 'IDR'
                      ? `Rp ${(user.balance * 16250).toLocaleString('id-ID')}`
                      : `$${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT`}
                  </span>
                </button>
              ) : user.role === 'SUPER_ADMIN' ? (
                <button
                  onClick={() => handleNav('admin')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#007bff]/20 border border-[#007bff] text-[#00d2ff] text-xs font-bold"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Super Admin Panel
                </button>
              ) : (
                <button
                  onClick={() => handleNav('subagent')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00c853]/20 border border-[#00c853] text-emerald-400 text-xs font-bold"
                >
                  <Users className="w-4 h-4" />
                  Sub-Agent Portal
                </button>
              )}

              {/* Notification Bell */}
              <button
                onClick={() => handleNav('notifications')}
                className="relative p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-[#050b18] animate-pulse" />
                )}
              </button>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bx-glass-soft border border-white/10 hover:border-[#007bff]/50 transition-all"
                >
                  <div className="w-7 h-7 rounded-full bx-blue-gradient flex items-center justify-center text-xs font-bold text-white shadow-md">
                    {user.name ? user.name[0].toUpperCase() : 'U'}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold text-white max-w-[100px] truncate">{user.name}</span>
                    <span className="text-[10px] text-gray-400 font-mono">{user.uid}</span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>

                {profileOpen && (
                  <div 
                    className="absolute top-full right-0 mt-2 w-56 rounded-xl bx-glass border border-[#2196f3]/30 p-2 shadow-2xl bg-[#0a1222] z-50 bx-fade-in"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <div className="p-2 border-b border-white/10 mb-1">
                      <p className="text-xs font-bold text-white">{user.name}</p>
                      <p className="text-[11px] text-gray-400">{user.email}</p>
                      <p className="text-[10px] text-[#00d2ff] font-mono mt-0.5">UID: {user.uid}</p>
                    </div>

                    <button
                      onClick={() => handleNav('profile')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-200 hover:bg-white/5 transition-colors"
                    >
                      <User className="w-4 h-4 text-indigo-400" />
                      My Profile
                    </button>

                    <button
                      onClick={() => handleNav('settings')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-gray-200 hover:bg-white/5 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-gray-400" />
                      Settings
                    </button>

                    <div className="border-t border-white/10 my-1" />

                    <button
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => handleNav('login')}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-200 hover:text-white hover:bg-white/5 border border-white/10 transition-all"
              >
                Log In
              </button>
              <button
                onClick={() => handleNav('register')}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all"
              >
                Register
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center gap-2">
          {user && (
            <button
              onClick={() => handleNav('notifications')}
              className="relative p-2 rounded-lg text-gray-300 hover:text-white"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
              )}
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bx-glass border-b border-[#2196f3]/20 bg-[#050b18]/95 px-4 pt-3 pb-6 space-y-3 bx-fade-in">
          {user && (
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between mb-2">
              <div>
                <p className="text-xs font-bold text-white">{user.name}</p>
                <p className="text-[10px] text-[#00d2ff] font-mono">UID: {user.uid}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400">Balance</p>
                <p className="text-xs font-bold text-emerald-400">
                  ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            {[...primaryNavItems, ...secondaryNavItems].map((item) => (
              <button
                key={item.view}
                onClick={() => handleNav(item.view)}
                className={`flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-medium text-left transition-all ${
                  view === item.view
                    ? 'bg-[#007bff]/20 text-[#00d2ff] border border-[#007bff]/40 font-bold'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          <div className="border-t border-white/10 pt-3">
            {user ? (
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="py-2.5 rounded-lg text-xs font-semibold text-center text-gray-200 border border-white/10"
                >
                  Log In
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="py-2.5 rounded-lg text-xs font-bold text-center text-white bx-blue-gradient"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <BehanceEmbedModal
        isOpen={showEmbedModal}
        onClose={() => setShowEmbedModal(false)}
        currentTheme={theme}
        onApplyTheme={(t) => setTheme(t as any)}
      />
    </header>
  );
}
