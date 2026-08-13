import React from 'react';
import { Logo } from './logo';
import { useAuth } from '../../lib/auth-store';
import { Shield, Lock, Globe, Headphones } from 'lucide-react';
import { View } from '../../types';

export function Footer() {
  const { navigate } = useAuth();

  const handleNav = (v: View) => {
    navigate(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#030712] border-t border-[#2196f3]/15 pt-12 pb-8 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Logo size="md" showTagline />
            <p className="text-gray-400 text-xs leading-relaxed mt-2">
              The premier platform for high-performance cryptocurrency binary trading, real-time technical analysis, and institutional portfolio management.
            </p>
            <div className="flex items-center gap-3 pt-2 text-gray-400">
              <span className="flex items-center gap-1 text-[11px]">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                256-bit Encrypted
              </span>
              <span className="flex items-center gap-1 text-[11px]">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                SSL Secured
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => handleNav('home')} className="hover:text-[#00d2ff] transition-colors">Home</button></li>
              <li><button onClick={() => handleNav('markets')} className="hover:text-[#00d2ff] transition-colors">Crypto Markets</button></li>
              <li><button onClick={() => handleNav('trade')} className="hover:text-[#00d2ff] transition-colors">Trading Terminal</button></li>
              <li><button onClick={() => handleNav('watchlist')} className="hover:text-[#00d2ff] transition-colors">My Watchlist</button></li>
              <li><button onClick={() => handleNav('assets')} className="hover:text-[#00d2ff] transition-colors">Portfolio Assets</button></li>
            </ul>
          </div>

          {/* Wallet & Account */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Account & Wallet</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => handleNav('deposit')} className="hover:text-[#00d2ff] transition-colors">Deposit Funds</button></li>
              <li><button onClick={() => handleNav('withdraw')} className="hover:text-[#00d2ff] transition-colors">Withdraw Wallet</button></li>
              <li><button onClick={() => handleNav('history')} className="hover:text-[#00d2ff] transition-colors">Transaction History</button></li>
              <li><button onClick={() => handleNav('profile')} className="hover:text-[#00d2ff] transition-colors">Account Profile</button></li>
              <li><button onClick={() => handleNav('settings')} className="hover:text-[#00d2ff] transition-colors">Security Settings</button></li>
            </ul>
          </div>

          {/* Support & Portal */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Support & Staff</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => handleNav('notifications')} className="hover:text-[#00d2ff] transition-colors">System Notifications</button></li>
              <li className="flex items-center gap-1.5 text-gray-300">
                <Headphones className="w-3.5 h-3.5 text-emerald-400" />
                24/7 Live Support Chat
              </li>
              <li className="pt-2">
                <button 
                  onClick={() => handleNav('admin-login')} 
                  className="px-3 py-1.5 rounded-lg bx-glass-soft text-[11px] font-semibold text-gray-300 hover:text-white hover:border-[#007bff] transition-all"
                >
                  Staff Portal Login
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>© 2026 BlockExchange. All rights reserved. Registered financial service provider.</p>
          <p className="max-w-xl text-center md:text-right leading-relaxed">
            Risk Warning: Trading digital assets and binary options involves substantial risk of capital loss. Ensure you fully understand the risks before trading.
          </p>
        </div>

      </div>
    </footer>
  );
}
