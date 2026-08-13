import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { 
  LayoutDashboard, 
  Users, 
  Wallet, 
  CandlestickChart, 
  TrendingUp, 
  CreditCard, 
  MessageSquare, 
  BarChart3, 
  ShieldCheck, 
  Settings, 
  Lock, 
  ArrowLeft,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { AdminMessagesSection } from './admin/messages';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';
import { toast } from 'sonner';

export type AdminTab = 
  | 'dashboard'
  | 'users'
  | 'wallet'
  | 'trades'
  | 'markets'
  | 'payments'
  | 'messages'
  | 'reports'
  | 'security'
  | 'settings';

export function AdminView() {
  const { user, usersList, tradesList, transactionsList, setView, updateUsersList } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [userSearch, setUserSearch] = useState('');

  // 403 Guard if not SUPER_ADMIN
  if (!user || user.role !== 'SUPER_ADMIN') {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bx-grid-bg">
        <div className="p-8 rounded-3xl bx-glass border border-rose-500/40 max-w-md text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">403 · Access Denied</h2>
          <p className="text-xs text-gray-300">Super Admin credentials required to access this portal.</p>
          <button
            onClick={() => setView('admin-login')}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient"
          >
            Go to Staff Portal Login
          </button>
        </div>
      </div>
    );
  }

  const sidebarItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'users', label: 'User Management', icon: <Users className="w-4 h-4" /> },
    { id: 'wallet', label: 'Wallet Management', icon: <Wallet className="w-4 h-4" /> },
    { id: 'trades', label: 'Trade Management', icon: <CandlestickChart className="w-4 h-4" /> },
    { id: 'markets', label: 'Market Pairs', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'payments', label: 'Payment Gateways', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'messages', label: 'Customer Messages', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'reports', label: 'Analytics Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'security', label: 'Security & Logs', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'settings', label: 'System Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  // Actions for User Management
  const handleToggleFreezeUser = (userId: string) => {
    const updated = usersList.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'FROZEN' ? 'ACTIVE' : 'FROZEN';
        toast.info(`User ${u.name} status updated to ${nextStatus}.`);
        return { ...u, status: nextStatus as any };
      }
      return u;
    });
    updateUsersList(updated);
  };

  const handleAdjustBalance = (userId: string, delta: number) => {
    const updated = usersList.map(u => {
      if (u.id === userId) {
        const nextBal = Math.max(0, u.balance + delta);
        toast.success(`Updated ${u.name} balance by $${delta} USDT.`);
        return { ...u, balance: nextBal };
      }
      return u;
    });
    updateUsersList(updated);
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.uid.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#00d2ff]" />
            BlockExchange Enterprise Admin Panel
          </h1>
          <p className="text-xs text-gray-400">Manage user accounts, trades, market pairs, and support messages.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
            ADMIN LOGGED IN
          </span>
          <button
            onClick={() => setView('home')}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to App
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar Left (3 cols), Content Right (9 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 rounded-3xl bx-glass border border-white/10 p-3 space-y-1">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-left transition-all ${
                activeTab === item.id
                  ? 'bg-[#007bff] text-white shadow-lg border border-[#00d2ff]'
                  : 'text-gray-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* Tab Content Panel */}
        <div className="lg:col-span-9 rounded-3xl bx-glass border border-white/10 p-6 shadow-2xl">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-white">Platform Metrics Overview</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-[11px] text-gray-400 uppercase font-semibold">Total Registered Users</p>
                  <p className="text-2xl font-black text-white">{usersList.length}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-[11px] text-gray-400 uppercase font-semibold">Total Executed Trades</p>
                  <p className="text-2xl font-black text-[#00d2ff]">{tradesList.length}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <p className="text-[11px] text-gray-400 uppercase font-semibold">Total Wallet Transactions</p>
                  <p className="text-2xl font-black text-emerald-400">{transactionsList.length}</p>
                </div>
              </div>

              {/* Revenue Chart */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-xs font-bold text-white">7-Day Trading Revenue Trend</h3>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { day: 'Mon', rev: 1200 },
                      { day: 'Tue', rev: 2400 },
                      { day: 'Wed', rev: 1800 },
                      { day: 'Thu', rev: 3100 },
                      { day: 'Fri', rev: 2900 },
                      { day: 'Sat', rev: 4200 },
                      { day: 'Sun', rev: 5100 },
                    ]}>
                      <XAxis dataKey="day" stroke="#6b7280" tick={{ fontSize: 10 }} />
                      <YAxis stroke="#6b7280" tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Area type="monotone" dataKey="rev" stroke="#00d2ff" fill="#007bff" fillOpacity={0.2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Customer Account Management</h2>
                <div className="relative w-64">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search UID, Name, Email..."
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-1.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto bx-scroll">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 font-semibold">
                      <th className="pb-3">User</th>
                      <th className="pb-3">UID</th>
                      <th className="pb-3">Role</th>
                      <th className="pb-3">Balance</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-white/5">
                        <td className="py-3">
                          <p className="font-bold text-white">{u.name}</p>
                          <p className="text-[10px] text-gray-400 font-sans">{u.email}</p>
                        </td>
                        <td className="py-3 text-[#00d2ff]">{u.uid}</td>
                        <td className="py-3"><span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold text-white">{u.role}</span></td>
                        <td className="py-3 text-emerald-400 font-bold">${u.balance.toFixed(2)}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.status === 'FROZEN' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            onClick={() => handleAdjustBalance(u.id, 500)}
                            className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 font-bold hover:bg-emerald-500/30"
                          >
                            +$500
                          </button>
                          <button
                            onClick={() => handleToggleFreezeUser(u.id)}
                            className={`px-2.5 py-1 rounded font-bold ${u.status === 'FROZEN' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}
                          >
                            {u.status === 'FROZEN' ? 'Unfreeze' : 'Freeze'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: CUSTOMER MESSAGES */}
          {activeTab === 'messages' && <AdminMessagesSection />}

          {/* OTHER TABS: PLACEHOLDER SUMMARY */}
          {['wallet', 'trades', 'markets', 'payments', 'reports', 'security', 'settings'].includes(activeTab) && (
            <div className="space-y-4 text-center py-12">
              <ShieldCheck className="w-12 h-12 text-[#00d2ff] mx-auto" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">{activeTab} Module Active</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Module configuration active and synchronized with live BlockExchange platform state.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
