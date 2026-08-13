import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { Users, Copy, Check, Shield, Wallet, ArrowLeft, Key, CandlestickChart } from 'lucide-react';
import { toast } from 'sonner';

export function SubAgentView() {
  const { user, usersList, tradesList, setView } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!user || user.role !== 'SUB_AGENT') {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bx-grid-bg">
        <div className="p-8 rounded-3xl bx-glass border border-rose-500/40 max-w-md text-center space-y-4">
          <Shield className="w-12 h-12 text-rose-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Sub-Agent Access Required</h2>
          <p className="text-xs text-gray-300">Please sign in as a Sub-Agent to view your client portal.</p>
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

  const myCode = user.invitationCode || 'PB-AG001';

  // Filter linked customers matching my invitation code
  const myCustomers = usersList.filter(u => u.linkedSubAgentId === myCode || u.linkedSubAgentId === user.id);
  const myCustomerIds = myCustomers.map(u => u.id);
  const myCustomerTrades = tradesList.filter(t => myCustomerIds.includes(t.userId));

  const totalCustomerBalance = myCustomers.reduce((acc, c) => acc + c.balance, 0);

  const copyCode = () => {
    navigator.clipboard.writeText(myCode);
    setCopied(true);
    toast.success('Invitation code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" />
            Sub-Agent Client Portal
          </h1>
          <p className="text-xs text-gray-400">Manage registered clients linked to your invitation code.</p>
        </div>

        <button
          onClick={() => setView('home')}
          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to App
        </button>
      </div>

      {/* Invitation Share Card & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Invitation Card */}
        <div className="p-6 rounded-3xl bx-glass border border-emerald-500/40 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Key className="w-4 h-4" />
            <span>Your Exclusive Invitation Code</span>
          </div>
          <div className="flex items-center justify-between bg-[#050b18] p-4 rounded-2xl border border-emerald-500/30">
            <span className="font-mono text-xl font-black text-white tracking-wider">{myCode}</span>
            <button
              onClick={copyCode}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-xs font-bold hover:bg-emerald-500/30 flex items-center gap-1"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
          </div>
          <p className="text-[11px] text-gray-400">Share this code with clients during registration to link them to your network.</p>
        </div>

        {/* Stats 1 */}
        <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-2 flex flex-col justify-center">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Linked Customers</p>
          <p className="text-3xl font-black text-white">{myCustomers.length}</p>
          <p className="text-[11px] text-emerald-400 font-semibold">Active Traders Linked</p>
        </div>

        {/* Stats 2 */}
        <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-2 flex flex-col justify-center">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Client Wallet Volume</p>
          <p className="text-3xl font-black text-[#00d2ff] font-mono">${totalCustomerBalance.toFixed(2)} USDT</p>
          <p className="text-[11px] text-gray-400">Combined balance across your client network.</p>
        </div>

      </div>

      {/* Linked Customers Table */}
      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Users className="w-4 h-4 text-emerald-400" />
          Registered Clients ({myCustomers.length})
        </h3>

        {myCustomers.length === 0 ? (
          <p className="text-xs text-gray-400">No clients registered with your invitation code {myCode} yet.</p>
        ) : (
          <div className="overflow-x-auto bx-scroll">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold">
                  <th className="pb-3">Client Name</th>
                  <th className="pb-3">Email</th>
                  <th className="pb-3">UID</th>
                  <th className="pb-3">Wallet Balance</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {myCustomers.map(c => (
                  <tr key={c.id} className="hover:bg-white/5">
                    <td className="py-3 font-bold text-white">{c.name}</td>
                    <td className="py-3 text-gray-300 font-sans">{c.email}</td>
                    <td className="py-3 text-[#00d2ff]">{c.uid}</td>
                    <td className="py-3 font-bold text-emerald-400">${c.balance.toFixed(2)}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                        {c.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400">{new Date(c.registeredAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
