import { Coin, Candle, PatternData } from '../types';

export const COINS: Coin[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    basePrice: 94820.50,
    change24h: 3.42,
    high24h: 96100.00,
    low24h: 92400.00,
    volume24h: '$42.8B',
    category: 'Featured',
    sparkline: [92400, 92800, 93100, 92900, 93500, 94100, 93800, 94500, 94200, 94820],
    color: '#F7931A',
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    basePrice: 3410.25,
    change24h: 2.15,
    high24h: 3480.00,
    low24h: 3320.00,
    volume24h: '$21.4B',
    category: 'Featured',
    sparkline: [3320, 3340, 3360, 3350, 3390, 3420, 3395, 3410, 3405, 3410],
    color: '#627EEA',
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    basePrice: 212.80,
    change24h: 5.84,
    high24h: 218.50,
    low24h: 198.20,
    volume24h: '$9.6B',
    category: 'Layer 1',
    sparkline: [198, 201, 203, 202, 207, 211, 209, 214, 211, 212.8],
    color: '#14F195',
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    basePrice: 654.10,
    change24h: 1.28,
    high24h: 665.00,
    low24h: 642.00,
    volume24h: '$3.2B',
    category: 'Layer 1',
    sparkline: [642, 645, 648, 646, 650, 652, 651, 656, 653, 654.1],
    color: '#F3BA2F',
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    basePrice: 2.45,
    change24h: 8.92,
    high24h: 2.62,
    low24h: 2.21,
    volume24h: '$7.8B',
    category: 'Popular',
    sparkline: [2.21, 2.25, 2.30, 2.28, 2.36, 2.42, 2.39, 2.48, 2.43, 2.45],
    color: '#23292F',
  },
  {
    symbol: 'ADA',
    name: 'Cardano',
    basePrice: 0.92,
    change24h: -1.45,
    high24h: 0.96,
    low24h: 0.89,
    volume24h: '$1.4B',
    category: 'Layer 1',
    sparkline: [0.95, 0.94, 0.93, 0.94, 0.92, 0.91, 0.93, 0.91, 0.92, 0.92],
    color: '#0033AD',
  },
  {
    symbol: 'DOGE',
    name: 'Dogecoin',
    basePrice: 0.38,
    change24h: 4.12,
    high24h: 0.41,
    low24h: 0.35,
    volume24h: '$4.1B',
    category: 'Popular',
    sparkline: [0.35, 0.36, 0.36, 0.37, 0.38, 0.37, 0.39, 0.38, 0.37, 0.38],
    color: '#C2A633',
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    basePrice: 38.60,
    change24h: 3.05,
    high24h: 39.80,
    low24h: 36.90,
    volume24h: '$1.1B',
    category: 'DeFi',
    sparkline: [36.9, 37.2, 37.5, 37.3, 38.0, 38.4, 38.1, 38.8, 38.4, 38.6],
    color: '#E84142',
  },
];

export const TRADE_OPTIONS = {
  30: { label: '30 Seconds', payoutRate: 0.20, payoutPercent: '20%' },
  60: { label: '60 Seconds', payoutRate: 0.30, payoutPercent: '30%' },
  120: { label: '120 Seconds', payoutRate: 0.50, payoutPercent: '50%' },
};

export const QUICK_AMOUNTS = [10, 25, 50, 100, 250, 500];

export function formatPrice(price: number): string {
  if (price >= 1000) {
    return '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  if (price >= 1) {
    return '$' + price.toFixed(2);
  }
  return '$' + price.toFixed(4);
}

// Generate initial historical candles
export function getInitialCandles(coin: Coin, count: number = 30): Candle[] {
  const candles: Candle[] = [];
  let currentPrice = coin.basePrice * 0.98;
  const now = Date.now();
  
  for (let i = count; i >= 0; i--) {
    const timeStr = new Date(now - i * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const delta = (Math.random() - 0.48) * (coin.basePrice * 0.005);
    const open = currentPrice;
    const close = Math.max(open + delta, 0.01);
    const high = Math.max(open, close) + Math.random() * (coin.basePrice * 0.002);
    const low = Math.min(open, close) - Math.random() * (coin.basePrice * 0.002);
    const volume = Math.floor(Math.random() * 500) + 100;
    
    candles.push({ time: timeStr, open, high, low, close, volume });
    currentPrice = close;
  }
  return candles;
}

// Tick candle helper
export function tickCandle(lastCandle: Candle, coin: Coin): Candle {
  const delta = (Math.random() - 0.49) * (coin.basePrice * 0.0015);
  const newClose = Math.max(lastCandle.close + delta, 0.01);
  const newHigh = Math.max(lastCandle.high, newClose);
  const newLow = Math.min(lastCandle.low, newClose);
  
  return {
    ...lastCandle,
    high: newHigh,
    low: newLow,
    close: newClose,
    volume: lastCandle.volume + Math.floor(Math.random() * 10),
  };
}

// Next 1-minute candle
export function nextCandle(lastCandle: Candle, coin: Coin): Candle {
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const open = lastCandle.close;
  const delta = (Math.random() - 0.48) * (coin.basePrice * 0.004);
  const close = Math.max(open + delta, 0.01);
  const high = Math.max(open, close) + Math.random() * (coin.basePrice * 0.002);
  const low = Math.min(open, close) - Math.random() * (coin.basePrice * 0.002);
  
  return { time: nowStr, open, high, low, close, volume: Math.floor(Math.random() * 300) + 50 };
}

// Compute Technical Analysis Pattern Overlay (Bollinger Bands, SMA, EMA, Support & Resistance)
export function computePattern(candles: Candle[]): PatternData[] {
  if (candles.length === 0) return [];

  const closes = candles.map(c => c.close);
  const allLows = candles.map(c => c.low);
  const allHighs = candles.map(c => c.high);
  
  const globalMin = Math.min(...allLows);
  const globalMax = Math.max(...allHighs);
  
  // Resistance level (near recent peak)
  const resistance = globalMax * 0.998;
  // Support level (near recent trough)
  const support = globalMin * 1.002;

  const period = 10;
  
  return candles.map((candle, idx) => {
    // SMA (10)
    let sma = candle.close;
    if (idx >= period - 1) {
      const slice = closes.slice(idx - period + 1, idx + 1);
      sma = slice.reduce((a, b) => a + b, 0) / period;
    }

    // EMA (5)
    let ema = candle.close;
    const k = 2 / (5 + 1);
    if (idx > 0) {
      ema = candle.close * k + (closes[idx - 1] || candle.close) * (1 - k);
    }

    // Bollinger Bands (Standard Deviation)
    let stdDev = 0;
    if (idx >= period - 1) {
      const slice = closes.slice(idx - period + 1, idx + 1);
      const variance = slice.reduce((acc, val) => acc + Math.pow(val - sma, 2), 0) / period;
      stdDev = Math.sqrt(variance);
    } else {
      stdDev = candle.close * 0.008;
    }

    const upper = sma + stdDev * 2.1;
    const lower = sma - stdDev * 2.1;

    return {
      time: candle.time,
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close,
      sma,
      ema,
      upper,
      lower,
      support,
      resistance,
    };
  });
}
