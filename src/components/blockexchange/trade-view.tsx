import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../../lib/auth-store';
import { COINS, formatPrice, getInitialCandles, tickCandle, nextCandle, computePattern, TRADE_OPTIONS, QUICK_AMOUNTS } from '../../lib/market-data';
import { Coin, Candle, Trade } from '../../types';
import { ComposedChart, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, Line, ReferenceLine, Label } from 'recharts';
import { 
  Lock, 
  ArrowUp, 
  ArrowDown, 
  Clock, 
  Wallet, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  XCircle,
  CandlestickChart as ChartIcon
} from 'lucide-react';
import { toast } from 'sonner';

// Custom Candlestick shape component
const CandlestickShape = (props: any) => {
  const { x, width, payload, background, yMin, yMax } = props;
  if (!payload || !background || typeof yMin !== 'number' || typeof yMax !== 'number') return null;

  const { open, high, low, close } = payload;
  const isGreen = close >= open;
  const color = isGreen ? '#00c853' : '#ff3b30';

  const plotTop = background.y;
  const plotH = background.height;
  const range = yMax - yMin || 1;

  const yFor = (val: number) => plotTop + ((yMax - val) / range) * plotH;

  const yHigh = yFor(high);
  const yLow = yFor(low);
  const yOpen = yFor(open);
  const yClose = yFor(close);

  const cx = x + width / 2;
  const bodyTop = Math.min(yOpen, yClose);
  const bodyH = Math.max(Math.abs(yOpen - yClose), 2);
  const bodyW = Math.max(width * 0.65, 4);
  const bx = cx - bodyW / 2;

  return (
    <g>
      {/* High-Low Wick */}
      <line x1={cx} y1={yHigh} x2={cx} y2={yLow} stroke={color} strokeWidth={1.5} />
      {/* Open-Close Body */}
      <rect x={bx} y={bodyTop} width={bodyW} height={bodyH} fill={color} stroke={color} rx={1} />
    </g>
  );
};

export function TradeView() {
  const { user, navigate, addTrade, settleTrade, tradesList } = useAuth();

  const [selectedCoin, setSelectedCoin] = useState<Coin>(COINS[0]);
  const [candles, setCandles] = useState<Candle[]>(() => getInitialCandles(COINS[0], 25));
  const [direction, setDirection] = useState<'UP' | 'DOWN'>('UP');
  const [duration, setDuration] = useState<30 | 60 | 120>(60);
  const [amount, setAmount] = useState<number>(50);

  // Active trade state
  const [activeTrade, setActiveTrade] = useState<{ tradeId: string; remaining: number; total: number; entryPrice: number } | null>(null);

  // Live price tick simulation
  useEffect(() => {
    setCandles(getInitialCandles(selectedCoin, 25));

    const interval = setInterval(() => {
      setCandles(prev => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const updatedLast = tickCandle(last, selectedCoin);
        return [...prev.slice(0, -1), updatedLast];
      });
    }, 1800);

    const minuteInterval = setInterval(() => {
      setCandles(prev => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        const newC = nextCandle(last, selectedCoin);
        return [...prev.slice(1), newC];
      });
    }, 30000);

    return () => {
      clearInterval(interval);
      clearInterval(minuteInterval);
    };
  }, [selectedCoin.symbol]);

  // Compute pattern overlay data
  const patternData = useMemo(() => computePattern(candles), [candles]);

  const yDomain = useMemo(() => {
    if (candles.length === 0) return [0, 100];
    const lows = candles.map(c => c.low);
    const highs = candles.map(c => c.high);
    const min = Math.min(...lows);
    const max = Math.max(...highs);
    const padding = (max - min) * 0.1 || 10;
    return [min - padding, max + padding];
  }, [candles]);

  const currentPrice = candles.length > 0 ? candles[candles.length - 1].close : selectedCoin.basePrice;

  // Active trade countdown timer
  useEffect(() => {
    if (!activeTrade) return;

    const timer = setInterval(() => {
      setActiveTrade(prev => {
        if (!prev) return null;
        if (prev.remaining <= 1) {
          // Time's up: settle trade
          const exitPrice = currentPrice;
          const isWin = prev.remaining === 1 && (
            (direction === 'UP' && exitPrice > prev.entryPrice) ||
            (direction === 'DOWN' && exitPrice < prev.entryPrice)
          );

          const payoutRate = TRADE_OPTIONS[duration].payoutRate;
          const profit = isWin ? amount * payoutRate : -amount;
          const result = isWin ? 'WIN' : 'LOSE';

          settleTrade(prev.tradeId, exitPrice, result, profit);

          if (isWin) {
            toast.success(`TRADE WIN! Earned +$${profit.toFixed(2)} USDT (${TRADE_OPTIONS[duration].payoutPercent})`);
          } else {
            toast.error(`Trade Lost (-$${amount} USDT). Price moved opposite.`);
          }

          return null;
        }
        return { ...prev, remaining: prev.remaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeTrade, currentPrice, direction, duration, amount, settleTrade]);

  // Execute trade
  const handlePlaceTrade = () => {
    if (!user) {
      toast.error('Please log in to execute trades.');
      navigate('login');
      return;
    }

    if (amount <= 0) return toast.error('Please enter a valid trade amount.');
    if (amount > user.balance) return toast.error('Insufficient wallet balance. Please deposit funds.');

    const newTradeId = `trd-${Date.now()}`;
    const newTrade: Trade = {
      id: newTradeId,
      userId: user.id,
      userEmail: user.email,
      userName: user.name,
      symbol: selectedCoin.symbol,
      direction,
      duration,
      amount,
      entryPrice: currentPrice,
      payoutRate: TRADE_OPTIONS[duration].payoutRate,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + duration * 1000).toISOString(),
    };

    addTrade(newTrade);
    setActiveTrade({ tradeId: newTradeId, remaining: duration, total: duration, entryPrice: currentPrice });
    toast.info(`Binary ${direction} trade placed on ${selectedCoin.symbol} for $${amount} USDT!`);
  };

  const userTrades = user ? tradesList.filter(t => t.userId === user.id) : [];

  return (
    <div className="bx-fade-in max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header & Coin Switcher */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <ChartIcon className="w-6 h-6 text-[#00d2ff]" />
            Trading Terminal
          </h1>
          <p className="text-xs text-gray-400">High-frequency binary options trading on real-time price feeds.</p>
        </div>

        {/* 8 Coin Selector Bar */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 bx-scroll">
          {COINS.map(coin => (
            <button
              key={coin.symbol}
              onClick={() => setSelectedCoin(coin)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCoin.symbol === coin.symbol
                  ? 'bg-[#007bff] text-white shadow-[0_0_15px_rgba(0,123,255,0.4)] border border-[#00d2ff]'
                  : 'bx-glass text-gray-300 hover:text-white hover:border-white/20'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: coin.color }} />
              <span>{coin.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Chart Column (Left) & Trading Form Column (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: CANDLESTICK CHART & TECHNICAL ANALYSIS LAYER */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative rounded-3xl bx-glass border border-[#2196f3]/30 p-6 space-y-4 overflow-hidden shadow-2xl">
            
            {/* Chart Top Bar Info */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-white">{selectedCoin.name} ({selectedCoin.symbol}/USDT)</span>
                <span className="bx-pulse-dot" />
                <span className="text-xs font-mono font-bold text-emerald-400">LIVE</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-white font-mono">{formatPrice(currentPrice)}</span>
              </div>
            </div>

            {/* CHART CONTAINER WITH GATED TA PATTERN OVERLAY */}
            <div className="relative h-[420px] w-full">
              
              {/* Stacked Recharts ComposedChart */}
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={patternData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#6b7280" tick={{ fontSize: 10 }} />
                  <YAxis domain={yDomain} orientation="right" stroke="#6b7280" tick={{ fontSize: 10 }} tickFormatter={(v) => '$' + v.toFixed(0)} />
                  <Tooltip
                    content={({ payload }) => {
                      if (!payload || !payload.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div className="p-3 rounded-xl bx-glass text-xs font-mono space-y-1 text-white border border-[#00d2ff]/40 shadow-xl bg-[#0a1222]">
                          <p className="font-bold text-[#00d2ff]">{d.time}</p>
                          <p>Open: ${d.open.toFixed(2)}</p>
                          <p>High: ${d.high.toFixed(2)}</p>
                          <p>Low: ${d.low.toFixed(2)}</p>
                          <p>Close: ${d.close.toFixed(2)}</p>
                          {user && (
                            <>
                              <p className="text-cyan-400">SMA(10): ${d.sma?.toFixed(2)}</p>
                              <p className="text-purple-400">EMA(5): ${d.ema?.toFixed(2)}</p>
                              <p className="text-[#007bff]">Boll Upper: ${d.upper?.toFixed(2)}</p>
                            </>
                          )}
                        </div>
                      );
                    }}
                  />

                  {/* BASE CANDLESTICKS LAYER (Always visible) */}
                  <Line dataKey="high" shape={<CandlestickShape yMin={yDomain[0]} yMax={yDomain[1]} />} isAnimationActive={false} />

                  {/* TECHNICAL ANALYSIS PATTERN LAYER (GATED FOR LOGGED-IN TRADERS) */}
                  {user && (
                    <>
                      {/* Bollinger Bands Shaded Area */}
                      <Area dataKey="upper" stroke="#007bff" strokeDasharray="3 3" fill="#007bff" fillOpacity={0.08} />
                      <Line dataKey="lower" stroke="#007bff" strokeDasharray="3 3" dot={false} />
                      {/* SMA (Orange Line) */}
                      <Line dataKey="sma" stroke="#f5a623" strokeWidth={2} dot={false} />
                      {/* EMA (Purple Line) */}
                      <Line dataKey="ema" stroke="#c084fc" strokeWidth={2} dot={false} />
                      {/* Resistance & Support Reference Lines */}
                      {patternData.length > 0 && patternData[0].resistance && (
                        <ReferenceLine y={patternData[0].resistance} stroke="#ff3b30" strokeDasharray="4 4">
                          <Label value="Resistance" position="insideTopRight" fill="#ff3b30" fontSize={10} />
                        </ReferenceLine>
                      )}
                      {patternData.length > 0 && patternData[0].support && (
                        <ReferenceLine y={patternData[0].support} stroke="#00c853" strokeDasharray="4 4">
                          <Label value="Support" position="insideBottomRight" fill="#00c853" fontSize={10} />
                        </ReferenceLine>
                      )}
                    </>
                  )}

                </ComposedChart>
              </ResponsiveContainer>

              {/* CRITICAL FEATURE: BLURRED LOCK OVERLAY FOR GUESTS */}
              {!user && (
                <div className="absolute inset-0 bg-[#050b18]/70 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center p-6 space-y-4 z-20 border border-[#2196f3]/30">
                  <div className="w-16 h-16 rounded-full bx-blue-gradient flex items-center justify-center text-white shadow-2xl bx-glow">
                    <Lock className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-xl font-extrabold text-white">Technical Analysis Pattern Locked</h3>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Bollinger Bands, Moving Averages (EMA/SMA), and Support & Resistance indicator levels are exclusively unlocked for registered traders.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate('login')}
                    className="px-6 py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center gap-2"
                  >
                    Log In to Unlock Indicators
                  </button>
                </div>
              )}

            </div>

            {/* Indicator Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-2 border-t border-white/10">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#00c853]" /> Green (Bullish)</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#ff3b30]" /> Red (Bearish)</span>
              {user ? (
                <>
                  <span className="flex items-center gap-1.5 text-amber-400 font-semibold"><span className="w-3 h-0.5 bg-[#f5a623]" /> SMA (10)</span>
                  <span className="flex items-center gap-1.5 text-purple-400 font-semibold"><span className="w-3 h-0.5 bg-[#c084fc]" /> EMA (5)</span>
                  <span className="flex items-center gap-1.5 text-[#00d2ff] font-semibold"><span className="w-3 h-0.5 bg-[#007bff]" /> Bollinger Bands</span>
                </>
              ) : (
                <span className="text-[#00d2ff] font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" /> TA Indicators Locked
                </span>
              )}
            </div>

          </div>
        </div>

        {/* RIGHT: BINARY OPTIONS TRADING PANEL */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bx-glass border border-[#2196f3]/30 shadow-2xl space-y-5">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-lg font-bold text-white">Place Binary Option</h2>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Up to 50% Payout
              </span>
            </div>

            {/* Direction Selection */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">1. Market Direction</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDirection('UP')}
                  className={`py-3.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    direction === 'UP'
                      ? 'bx-green-gradient text-white bx-glow-green border border-emerald-400'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  <ArrowUp className="w-4 h-4" />
                  BUY UP (CALL)
                </button>
                <button
                  onClick={() => setDirection('DOWN')}
                  className={`py-3.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    direction === 'DOWN'
                      ? 'bx-red-gradient text-white bx-glow-red border border-rose-400'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  <ArrowDown className="w-4 h-4" />
                  BUY DOWN (PUT)
                </button>
              </div>
            </div>

            {/* Duration Selection */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">2. Option Duration</label>
              <div className="grid grid-cols-3 gap-2">
                {([30, 60, 120] as const).map(d => (
                  <button
                    key={d}
                    onClick={() => setDuration(d)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center ${
                      duration === d
                        ? 'bg-[#007bff] text-white border border-[#00d2ff] shadow-md'
                        : 'bg-white/5 text-gray-400 hover:text-white border border-white/10'
                    }`}
                  >
                    <span>{d}s</span>
                    <span className="text-[10px] text-emerald-300">+{TRADE_OPTIONS[d].payoutPercent}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Selection */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-gray-300 mb-2">
                <span>3. Trade Amount (USDT)</span>
                {user && (
                  <span className="text-emerald-400 font-mono">
                    Balance: ${user.balance.toFixed(2)}
                  </span>
                )}
              </div>

              <input
                type="number"
                min="10"
                max={user ? user.balance : 10000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-[#050b18]/90 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-sm font-mono font-bold text-white focus:outline-none mb-2"
              />

              <div className="grid grid-cols-6 gap-1.5">
                {QUICK_AMOUNTS.map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmount(a)}
                    className="py-1 rounded-lg bg-white/5 hover:bg-[#007bff]/30 text-[11px] font-mono text-gray-300 border border-white/10"
                  >
                    ${a}
                  </button>
                ))}
              </div>
            </div>

            {/* Payout Summary */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Entry Price:</span>
                <span className="font-mono text-white font-bold">{formatPrice(currentPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Potential Profit:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  +${(amount * TRADE_OPTIONS[duration].payoutRate).toFixed(2)} USDT ({TRADE_OPTIONS[duration].payoutPercent})
                </span>
              </div>
            </div>

            {/* Active Countdown Bar */}
            {activeTrade && (
              <div className="p-4 rounded-xl bg-[#007bff]/20 border border-[#00d2ff]/40 space-y-2 bx-fade-in text-center">
                <p className="text-xs font-bold text-[#00d2ff] flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4 animate-spin" />
                  Active Trade Settling in {activeTrade.remaining}s
                </p>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#00d2ff] to-[#007bff] h-full transition-all duration-1000"
                    style={{ width: `${(activeTrade.remaining / activeTrade.total) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Place Trade Action Button */}
            {user ? (
              <button
                onClick={handlePlaceTrade}
                disabled={!!activeTrade}
                className="w-full py-4 rounded-xl text-sm font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-xl"
              >
                Execute {direction} Option
              </button>
            ) : (
              <button
                onClick={() => navigate('login')}
                className="w-full py-4 rounded-xl text-sm font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2"
              >
                Log In to Place Trade
              </button>
            )}

          </div>
        </div>

      </div>

      {/* RECENT TRADES HISTORY TABLE */}
      {user && (
        <div className="p-6 rounded-3xl bx-glass border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white">Your Recent Binary Options History</h3>
          {userTrades.length === 0 ? (
            <p className="text-xs text-gray-400">No trading history recorded yet. Place your first trade above.</p>
          ) : (
            <div className="overflow-x-auto bx-scroll">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 font-semibold">
                    <th className="pb-3">Trade ID</th>
                    <th className="pb-3">Symbol</th>
                    <th className="pb-3">Direction</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Entry Price</th>
                    <th className="pb-3">Exit Price</th>
                    <th className="pb-3">Result</th>
                    <th className="pb-3">Profit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono">
                  {userTrades.map((t) => (
                    <tr key={t.id} className="hover:bg-white/5">
                      <td className="py-3 text-gray-400">{t.id}</td>
                      <td className="py-3 font-bold text-white">{t.symbol}</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${t.direction === 'UP' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                          {t.direction}
                        </span>
                      </td>
                      <td className="py-3 text-white">${t.amount}</td>
                      <td className="py-3 text-gray-300">{formatPrice(t.entryPrice)}</td>
                      <td className="py-3 text-gray-300">{t.exitPrice ? formatPrice(t.exitPrice) : 'Pending'}</td>
                      <td className="py-3">
                        {t.result === 'WIN' ? (
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> WIN
                          </span>
                        ) : t.result === 'LOSE' ? (
                          <span className="text-rose-400 font-bold flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> LOSE
                          </span>
                        ) : (
                          <span className="text-amber-400 font-bold">ACTIVE</span>
                        )}
                      </td>
                      <td className={`py-3 font-bold ${t.profit && t.profit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {t.profit !== undefined ? `${t.profit >= 0 ? '+' : ''}$${t.profit.toFixed(2)}` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
