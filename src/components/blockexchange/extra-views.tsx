import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { COINS, formatPrice } from '../../lib/market-data';
import { Coin } from '../../types';
import { 
  TrendingUp, 
  Search, 
  Star, 
  PieChart, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  History as HistoryIcon, 
  User, 
  Bell, 
  Settings as SettingsIcon, 
  Copy, 
  Check, 
  Shield, 
  CreditCard, 
  Building2, 
  Wallet,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

/* 1. MARKETS VIEW */
export function MarketsView() {
  const { navigate, watchlist, toggleWatchlist } = useAuth();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Featured', 'Layer 1', 'DeFi', 'Popular'];

  const filtered = COINS.filter(coin => {
    const matchSearch = coin.name.toLowerCase().includes(search.toLowerCase()) || coin.symbol.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === 'All' || coin.category === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-[#00d2ff]" />
            Crypto Markets
          </h1>
          <p className="text-xs text-gray-400">Explore real-time prices, 24h market trends, and binary option trading pairs.</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search coin..."
            className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 bx-scroll">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[#007bff] text-white shadow-md'
                : 'bx-glass text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Markets Table */}
      <div className="rounded-3xl bx-glass border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto bx-scroll">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-gray-400 font-semibold bg-white/5">
                <th className="p-4">Watch</th>
                <th className="p-4">Asset Name</th>
                <th className="p-4">Price</th>
                <th className="p-4">24h Change</th>
                <th className="p-4">24h High / Low</th>
                <th className="p-4">24h Volume</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {filtered.map(coin => {
                const isWatch = watchlist.includes(coin.symbol);
                return (
                  <tr key={coin.symbol} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <button 
                        onClick={() => toggleWatchlist(coin.symbol)}
                        className="text-gray-500 hover:text-amber-400"
                      >
                        <Star className={`w-4 h-4 ${isWatch ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white"
                          style={{ backgroundColor: coin.color + '40', color: coin.color }}
                        >
                          {coin.symbol[0]}
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{coin.name}</p>
                          <p className="text-[10px] text-gray-400">{coin.symbol}/USDT</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-white font-extrabold text-sm">{formatPrice(coin.basePrice)}</td>
                    <td className="p-4">
                      <span className={`font-bold ${coin.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(2)}%
                      </span>
                    </td>
                    <td className="p-4 text-gray-300">
                      {formatPrice(coin.high24h)} / {formatPrice(coin.low24h)}
                    </td>
                    <td className="p-4 text-gray-400">{coin.volume24h}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => navigate('trade')}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bx-blue-gradient hover:opacity-90"
                      >
                        Trade Now
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* 2. WATCHLIST VIEW */
export function WatchlistView() {
  const { watchlist, toggleWatchlist, navigate } = useAuth();
  const savedCoins = COINS.filter(c => watchlist.includes(c.symbol));

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
          My Watchlist
        </h1>
        <p className="text-xs text-gray-400">Track your favorite digital assets in real-time.</p>
      </div>

      {savedCoins.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bx-glass border border-white/10 space-y-4">
          <Star className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-base font-bold text-white">Your Watchlist is Empty</h3>
          <p className="text-xs text-gray-400">Click the star icon next to any crypto asset on the Markets page to add it here.</p>
          <button 
            onClick={() => navigate('markets')}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient"
          >
            Browse Crypto Markets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savedCoins.map(coin => (
            <div key={coin.symbol} className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                    style={{ backgroundColor: coin.color + '40', color: coin.color }}
                  >
                    {coin.symbol[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{coin.name}</h3>
                    <p className="text-xs text-gray-400 font-mono">{coin.symbol}/USDT</p>
                  </div>
                </div>
                <button onClick={() => toggleWatchlist(coin.symbol)}>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </button>
              </div>

              <div>
                <p className="text-2xl font-black text-white font-mono">{formatPrice(coin.basePrice)}</p>
                <p className={`text-xs font-bold ${coin.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(2)}% 24h
                </p>
              </div>

              <button
                onClick={() => navigate('trade')}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bx-blue-gradient"
              >
                Trade {coin.symbol}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 3. ASSETS VIEW */
export function AssetsView() {
  const { user, navigate } = useAuth();

  if (!user) return null;

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <PieChart className="w-6 h-6 text-[#00d2ff]" />
          Portfolio & Assets Overview
        </h1>
        <p className="text-xs text-gray-400">Manage your trading balance, frozen margin, and asset allocations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bx-glass border border-[#2196f3]/30 space-y-2">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Portfolio Value</p>
          <p className="text-3xl font-black text-white font-mono">
            ${(user.balance + user.frozenFunds).toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
          </p>
          <span className="inline-block text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">100% Liquid</span>
        </div>

        <div className="p-6 rounded-3xl bx-glass border border-emerald-500/30 space-y-2">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Available Margin</p>
          <p className="text-3xl font-black text-emerald-400 font-mono">
            ${user.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
          </p>
          <p className="text-[11px] text-gray-400">Ready for instant binary options orders.</p>
        </div>

        <div className="p-6 rounded-3xl bx-glass border border-amber-500/30 space-y-2">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">In Active Trades (Frozen)</p>
          <p className="text-3xl font-black text-amber-400 font-mono">
            ${user.frozenFunds.toLocaleString('en-US', { minimumFractionDigits: 2 })} USDT
          </p>
          <p className="text-[11px] text-gray-400">Locked in active options positions.</p>
        </div>
      </div>

      <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Wallet Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => navigate('deposit')}
            className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient flex items-center gap-2"
          >
            <ArrowDownToLine className="w-4 h-4" /> Deposit Funds
          </button>
          <button 
            onClick={() => navigate('withdraw')}
            className="px-6 py-3 rounded-xl text-xs font-bold text-gray-200 bg-white/10 hover:bg-white/20 border border-white/15 flex items-center gap-2"
          >
            <ArrowUpFromLine className="w-4 h-4" /> Withdraw Wallet
          </button>
        </div>
      </div>
    </div>
  );
}

/* 4. DEPOSIT VIEW */
export function DepositView() {
  const { user, setUser, addTransaction } = useAuth();
  const [method, setMethod] = useState<'CRYPTO' | 'BANK' | 'CARD'>('CRYPTO');
  const [amount, setAmount] = useState<number>(500);
  const [copied, setCopied] = useState(false);

  const walletAddr = 'TYa872XkNmP1994BxQ90182100A21Z7TRC';

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (amount <= 0) return toast.error('Enter a valid deposit amount.');

    const newTx = {
      id: `tx-${Date.now()}`,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      type: 'DEPOSIT' as const,
      amount,
      method: method === 'CRYPTO' ? 'Crypto (USDT-TRC20)' : method === 'BANK' ? 'Bank Wire Transfer' : 'Credit Card',
      status: 'APPROVED' as const, // Auto-approve for demo speed
      createdAt: new Date().toISOString(),
    };

    addTransaction(newTx);
    setUser({ ...user, balance: user.balance + amount });
    toast.success(`Deposit of $${amount} USDT confirmed and added to your balance!`);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddr);
    setCopied(true);
    toast.info('TRC20 Deposit address copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ArrowDownToLine className="w-6 h-6 text-emerald-400" />
          Deposit Funds
        </h1>
        <p className="text-xs text-gray-400">Add capital to your trading account instantly.</p>
      </div>

      <div className="p-8 rounded-3xl bx-glass border border-[#2196f3]/30 space-y-6 shadow-2xl">
        {/* Method Select */}
        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-2">Select Deposit Method</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'CRYPTO', label: 'USDT (TRC20)', icon: <Wallet className="w-4 h-4 text-[#00d2ff]" /> },
              { id: 'BANK', label: 'Bank Wire', icon: <Building2 className="w-4 h-4 text-emerald-400" /> },
              { id: 'CARD', label: 'Credit Card', icon: <CreditCard className="w-4 h-4 text-amber-400" /> },
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id as any)}
                className={`p-3.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-2 ${
                  method === m.id
                    ? 'bg-[#007bff] text-white border border-[#00d2ff] shadow-md'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        {method === 'CRYPTO' && (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <p className="text-xs text-gray-300 font-semibold">Official USDT TRC20 Wallet Address:</p>
            <div className="flex items-center gap-2 bg-[#050b18] p-3 rounded-xl border border-white/15">
              <span className="font-mono text-xs text-emerald-400 flex-1 truncate">{walletAddr}</span>
              <button onClick={copyAddress} className="p-1.5 rounded bg-white/10 text-white hover:bg-white/20">
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        {/* Deposit Form */}
        <form onSubmit={handleDepositSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Deposit Amount (USDT)</label>
            <input
              type="number"
              min="10"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-3 text-base font-mono font-bold text-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[100, 250, 500, 1000].map(a => (
              <button
                key={a}
                type="button"
                onClick={() => setAmount(a)}
                className="py-1.5 rounded-lg bg-white/5 hover:bg-[#007bff]/30 text-xs font-mono text-gray-300 border border-white/10"
              >
                +${a}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95"
          >
            Confirm & Add ${amount} USDT Deposit
          </button>
        </form>
      </div>
    </div>
  );
}

/* 5. WITHDRAW VIEW */
export function WithdrawView() {
  const { user, setUser, addTransaction } = useAuth();
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState<number>(100);

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!address.trim()) return toast.error('Please enter a valid wallet address.');
    if (amount <= 0 || amount > user.balance) return toast.error('Invalid withdrawal amount or insufficient balance.');

    const newTx = {
      id: `tx-${Date.now()}`,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      type: 'WITHDRAW' as const,
      amount,
      method: `USDT-TRC20 to ${address.slice(0, 8)}...`,
      status: 'APPROVED' as const,
      createdAt: new Date().toISOString(),
    };

    addTransaction(newTx);
    setUser({ ...user, balance: user.balance - amount });
    toast.success(`Withdrawal request for $${amount} USDT submitted and processed!`);
  };

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ArrowUpFromLine className="w-6 h-6 text-rose-400" />
          Withdraw Funds
        </h1>
        <p className="text-xs text-gray-400">Transfer trading profits directly to your personal crypto wallet.</p>
      </div>

      <div className="p-8 rounded-3xl bx-glass border border-[#2196f3]/30 space-y-6 shadow-2xl">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex justify-between items-center text-xs">
          <span className="text-gray-300 font-semibold">Available Wallet Balance:</span>
          <span className="font-mono text-emerald-400 font-bold text-sm">
            ${user?.balance.toFixed(2)} USDT
          </span>
        </div>

        <form onSubmit={handleWithdrawSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Destination TRC20 Wallet Address *</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="T..."
              className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-xs text-white font-mono focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Withdrawal Amount (USDT) *</label>
            <input
              type="number"
              min="10"
              max={user?.balance}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-base font-mono font-bold text-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-500 shadow-xl transition-colors"
          >
            Submit Withdrawal Request
          </button>
        </form>
      </div>
    </div>
  );
}

/* 6. HISTORY VIEW */
export function HistoryView() {
  const { user, tradesList, transactionsList } = useAuth();
  const [tab, setTab] = useState<'TRADES' | 'TRANSACTIONS'>('TRADES');

  const userTrades = user ? tradesList.filter(t => t.userId === user.id) : [];
  const userTxs = user ? transactionsList.filter(t => t.userId === user.id) : [];

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <HistoryIcon className="w-6 h-6 text-blue-400" />
            Activity History
          </h1>
          <p className="text-xs text-gray-400">Detailed logs of your options trades and wallet transactions.</p>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-bold">
          <button
            onClick={() => setTab('TRADES')}
            className={`px-4 py-2 rounded-lg transition-all ${tab === 'TRADES' ? 'bg-[#007bff] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Options Trades
          </button>
          <button
            onClick={() => setTab('TRANSACTIONS')}
            className={`px-4 py-2 rounded-lg transition-all ${tab === 'TRANSACTIONS' ? 'bg-[#007bff] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Wallet Deposits/Withdrawals
          </button>
        </div>
      </div>

      <div className="p-6 rounded-3xl bx-glass border border-white/10 overflow-hidden shadow-2xl">
        {tab === 'TRADES' ? (
          userTrades.length === 0 ? (
            <p className="text-xs text-gray-400">No binary trades found.</p>
          ) : (
            <div className="overflow-x-auto bx-scroll">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold">
                    <th className="pb-3">Trade ID</th>
                    <th className="pb-3">Symbol</th>
                    <th className="pb-3">Direction</th>
                    <th className="pb-3">Duration</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Result</th>
                    <th className="pb-3">Profit</th>
                    <th className="pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {userTrades.map(t => (
                    <tr key={t.id} className="hover:bg-white/5">
                      <td className="py-3 text-gray-400">{t.id}</td>
                      <td className="py-3 font-bold text-white">{t.symbol}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.direction === 'UP' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                          {t.direction}
                        </span>
                      </td>
                      <td className="py-3 text-gray-300">{t.duration}s</td>
                      <td className="py-3 text-white">${t.amount}</td>
                      <td className="py-3 font-bold text-emerald-400">{t.result || 'ACTIVE'}</td>
                      <td className={`py-3 font-bold ${t.profit && t.profit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.profit !== undefined ? `${t.profit >= 0 ? '+' : ''}$${t.profit.toFixed(2)}` : '-'}
                      </td>
                      <td className="py-3 text-gray-400">{new Date(t.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          userTxs.length === 0 ? (
            <p className="text-xs text-gray-400">No wallet transactions found.</p>
          ) : (
            <div className="overflow-x-auto bx-scroll">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold">
                    <th className="pb-3">TX ID</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">Method</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {userTxs.map(tx => (
                    <tr key={tx.id} className="hover:bg-white/5">
                      <td className="py-3 text-gray-400">{tx.id}</td>
                      <td className="py-3 font-bold text-white">{tx.type}</td>
                      <td className="py-3 text-gray-300">{tx.method}</td>
                      <td className="py-3 text-emerald-400 font-bold">${tx.amount}</td>
                      <td className="py-3"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">{tx.status}</span></td>
                      <td className="py-3 text-gray-400">{new Date(tx.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  );
}

/* 7. PROFILE VIEW */
export function ProfileView() {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!user) return null;

  const copyUid = () => {
    navigator.clipboard.writeText(user.uid);
    setCopied(true);
    toast.info('UID copied to clipboard.');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bx-fade-in max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <User className="w-6 h-6 text-indigo-400" />
          User Profile
        </h1>
        <p className="text-xs text-gray-400">Account details and verification credentials.</p>
      </div>

      <div className="p-8 rounded-3xl bx-glass border border-white/10 space-y-6 shadow-2xl">
        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <div className="w-16 h-16 rounded-full bx-blue-gradient flex items-center justify-center text-2xl font-bold text-white shadow-xl">
            {user.name[0]}
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white">{user.name}</h2>
            <p className="text-xs text-gray-400">{user.email}</p>
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2.5 py-0.5 rounded-full bg-[#007bff]/20 border border-[#007bff] text-xs font-mono font-bold text-[#00d2ff]">
                UID: {user.uid}
              </span>
              <button onClick={copyUid} className="p-1 rounded bg-white/10 text-white hover:bg-white/20">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-4 rounded-2xl bg-white/5 space-y-2">
            <p className="text-gray-400 font-semibold">Account Status</p>
            <p className="font-bold text-emerald-400">{user.status}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 space-y-2">
            <p className="text-gray-400 font-semibold">KYC Verification</p>
            <p className="font-bold text-emerald-400">{user.kycStatus}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 space-y-2">
            <p className="text-gray-400 font-semibold">Phone Number</p>
            <p className="font-bold text-white font-mono">{user.phone || 'Not Provided'}</p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 space-y-2">
            <p className="text-gray-400 font-semibold">Country</p>
            <p className="font-bold text-white">{user.country || 'United States'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 8. NOTIFICATIONS VIEW */
export function NotificationsView() {
  const { user, notificationsList, markNotificationsRead } = useAuth();
  const userNotifs = user ? notificationsList.filter(n => n.userId === user.id) : [];

  return (
    <div className="bx-fade-in max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-yellow-400" />
            Notifications
          </h1>
          <p className="text-xs text-gray-400">System alerts and account updates.</p>
        </div>

        {user && (
          <button
            onClick={() => markNotificationsRead(user.id)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white"
          >
            Mark All Read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {userNotifs.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-8">No notifications available.</p>
        ) : (
          userNotifs.map(n => (
            <div 
              key={n.id}
              className={`p-4 rounded-2xl bx-glass border ${n.read ? 'border-white/10 opacity-75' : 'border-[#007bff]/50 bg-[#007bff]/10'} space-y-1`}
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">{n.title}</h4>
                <span className="text-[10px] text-gray-400">{new Date(n.createdAt).toLocaleTimeString()}</span>
              </div>
              <p className="text-xs text-gray-300">{n.body}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* 9. SETTINGS VIEW */
export function SettingsView() {
  const { user } = useAuth();
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const handlePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currPass || !newPass) return toast.error('Please enter passwords.');
    toast.success('Password updated successfully.');
    setCurrPass('');
    setNewPass('');
  };

  return (
    <div className="bx-fade-in max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-gray-400" />
          Settings & Security
        </h1>
        <p className="text-xs text-gray-400">Configure password and security preferences.</p>
      </div>

      <div className="p-8 rounded-3xl bx-glass border border-white/10 space-y-6 shadow-2xl">
        <h3 className="text-base font-bold text-white">Change Password</h3>

        <form onSubmit={handlePassSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Current Password</label>
            <input
              type="password"
              required
              value={currPass}
              onChange={(e) => setCurrPass(e.target.value)}
              className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">New Password</label>
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient"
          >
            Update Security Password
          </button>
        </form>
      </div>
    </div>
  );
}
