export type Role = 'CUSTOMER' | 'SUB_AGENT' | 'SUPER_ADMIN';

export type View = 
  | 'home'
  | 'login'
  | 'register'
  | 'admin-login'
  | 'trade'
  | 'markets'
  | 'watchlist'
  | 'assets'
  | 'deposit'
  | 'withdraw'
  | 'wallet'
  | 'history'
  | 'profile'
  | 'notifications'
  | 'settings'
  | 'admin'
  | 'subagent';

export interface AuthUser {
  id: string;
  uid: string;
  email: string;
  name: string;
  role: Role;
  balance: number;
  frozenFunds: number;
  vipLevel: number;
  phone?: string;
  country?: string;
  kycStatus: 'VERIFIED' | 'PENDING' | 'UNVERIFIED';
  status: 'ACTIVE' | 'FROZEN' | 'SUSPENDED';
  walletLocked: boolean;
  mustChangePassword?: boolean;
  invitationCode?: string; // Sub-agent code if role === 'SUB_AGENT'
  linkedSubAgentId?: string; // If customer was referred
  registeredAt: string;
  lastLoginAt?: string;
}

export interface Coin {
  symbol: string;
  name: string;
  basePrice: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: string;
  category: 'Featured' | 'Layer 1' | 'DeFi' | 'Popular';
  sparkline: number[];
  color: string;
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PatternData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  upper?: number;
  lower?: number;
  sma?: number;
  ema?: number;
  support?: number;
  resistance?: number;
}

export interface Trade {
  id: string;
  userId: string;
  userEmail?: string;
  userName?: string;
  symbol: string;
  direction: 'UP' | 'DOWN';
  duration: 30 | 60 | 120; // seconds
  amount: number;
  entryPrice: number;
  exitPrice?: number;
  payoutRate: number; // e.g. 0.20, 0.30, 0.50
  profit?: number;
  status: 'ACTIVE' | 'SETTLED' | 'CANCELLED';
  result?: 'WIN' | 'LOSE' | 'DRAW';
  createdAt: string;
  expiresAt: string;
  settledAt?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userEmail?: string;
  userName?: string;
  type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE_PROFIT' | 'TRADE_LOSS' | 'ADMIN_ADJUST';
  amount: number;
  method?: string;
  status: 'APPROVED' | 'PENDING' | 'REJECTED';
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  lastMessageText: string;
  lastMessageAt: string;
  unreadForAdmin: boolean;
  unreadForCustomer: boolean;
  messages: ChatMessage[];
}

export interface AuthState {
  user: AuthUser | null;
  view: View;
  usersList: AuthUser[];
  tradesList: Trade[];
  transactionsList: Transaction[];
  notificationsList: AppNotification[];
  conversationsList: Conversation[];
  watchlist: string[];
  theme: 'coinjar-exchange' | 'dark';
  currencyUnit: 'USDT' | 'IDR';
}
