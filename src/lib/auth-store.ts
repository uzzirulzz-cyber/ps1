import { useState, useEffect } from 'react';
import { AuthUser, View, Role, Trade, Transaction, AppNotification, Conversation } from '../types';

const STORAGE_KEY = 'blockexchange-auth-v12';

export const SEEDED_SUB_AGENTS: { email: string; code: string; name: string }[] = [
  { email: 'subagent1@trade1.com', code: 'PB-AG001', name: 'Sub-Agent Alpha (PB-AG001)' },
  { email: 'subagent2@trade2.com', code: 'PB-AG002', name: 'Sub-Agent Beta (PB-AG002)' },
  { email: 'subagent3@trade3.com', code: 'PB-AG003', name: 'Sub-Agent Gamma (PB-AG003)' },
  { email: 'subagent4@trade4.com', code: 'PB-AG004', name: 'Sub-Agent Delta (PB-AG004)' },
  { email: 'subagent5@trade5.com', code: 'PB-AG005', name: 'Sub-Agent Epsilon (PB-AG005)' },
];

export const SUPER_ADMIN_USER: AuthUser = {
  id: 'admin-001',
  uid: 'ADM-889900',
  email: 'support@blockexchange',
  name: 'BlockExchange Super Admin',
  role: 'SUPER_ADMIN',
  balance: 999999,
  frozenFunds: 0,
  vipLevel: 99,
  phone: '+1 800-555-0199',
  country: 'United States',
  kycStatus: 'VERIFIED',
  status: 'ACTIVE',
  walletLocked: false,
  mustChangePassword: false,
  registeredAt: '2026-01-01T00:00:00.000Z',
  lastLoginAt: new Date().toISOString(),
};

export const MOCK_USERS_SEED: AuthUser[] = [
  SUPER_ADMIN_USER,
  ...SEEDED_SUB_AGENTS.map((sa, idx) => ({
    id: `subagent-${idx + 1}`,
    uid: `AG-${1000 + idx}`,
    email: sa.email,
    name: sa.name,
    role: 'SUB_AGENT' as Role,
    balance: 50000,
    frozenFunds: 0,
    vipLevel: 5,
    phone: `+1 555-010${idx}`,
    country: 'United States',
    kycStatus: 'VERIFIED' as const,
    status: 'ACTIVE' as const,
    walletLocked: false,
    mustChangePassword: true, // First login password modal test
    invitationCode: sa.code,
    registeredAt: '2026-01-15T00:00:00.000Z',
  })),
  {
    id: 'cust-101',
    uid: 'BX-994821',
    email: 'trader1@gmail.com',
    name: 'Alex Rivera',
    role: 'CUSTOMER',
    balance: 1250.50,
    frozenFunds: 100,
    vipLevel: 2,
    phone: '+1 415-555-2671',
    country: 'United States',
    kycStatus: 'VERIFIED',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-1',
    registeredAt: '2026-02-01T12:00:00.000Z',
  },
  {
    id: 'cust-102',
    uid: 'BX-334102',
    email: 'sarah.k@crypto.io',
    name: 'Sarah Chen',
    role: 'CUSTOMER',
    balance: 5400.00,
    frozenFunds: 0,
    vipLevel: 3,
    phone: '+44 20-7946-0912',
    country: 'United Kingdom',
    kycStatus: 'VERIFIED',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-1',
    registeredAt: '2026-02-05T14:20:00.000Z',
  },
  {
    id: 'cust-103',
    uid: 'BX-772109',
    email: 'david.m@finance.de',
    name: 'David Müller',
    role: 'CUSTOMER',
    balance: 820.00,
    frozenFunds: 0,
    vipLevel: 1,
    phone: '+49 30-123456',
    country: 'Germany',
    kycStatus: 'PENDING',
    status: 'ACTIVE',
    walletLocked: false,
    linkedSubAgentId: 'subagent-2',
    registeredAt: '2026-02-08T09:15:00.000Z',
  }
];

export const MOCK_TRADES_SEED: Trade[] = [
  {
    id: 'trd-8801',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    symbol: 'BTC',
    direction: 'UP',
    duration: 60,
    amount: 100,
    entryPrice: 94500,
    exitPrice: 94820,
    payoutRate: 0.30,
    profit: 30,
    status: 'SETTLED',
    result: 'WIN',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    expiresAt: new Date(Date.now() - 3540000).toISOString(),
    settledAt: new Date(Date.now() - 3540000).toISOString(),
  },
  {
    id: 'trd-8802',
    userId: 'cust-102',
    userEmail: 'sarah.k@crypto.io',
    userName: 'Sarah Chen',
    symbol: 'ETH',
    direction: 'UP',
    duration: 120,
    amount: 250,
    entryPrice: 3380,
    exitPrice: 3410,
    payoutRate: 0.50,
    profit: 125,
    status: 'SETTLED',
    result: 'WIN',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
    expiresAt: new Date(Date.now() - 7080000).toISOString(),
    settledAt: new Date(Date.now() - 7080000).toISOString(),
  }
];

export const MOCK_TRANSACTIONS_SEED: Transaction[] = [
  {
    id: 'tx-1001',
    userId: 'cust-101',
    userEmail: 'trader1@gmail.com',
    userName: 'Alex Rivera',
    type: 'DEPOSIT',
    amount: 1000,
    method: 'Crypto Wallet (USDT-TRC20)',
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'tx-1002',
    userId: 'cust-102',
    userEmail: 'sarah.k@crypto.io',
    userName: 'Sarah Chen',
    type: 'DEPOSIT',
    amount: 5000,
    method: 'Bank Wire Transfer',
    status: 'APPROVED',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  }
];

export const MOCK_NOTIFICATIONS_SEED: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'cust-101',
    title: 'Welcome to BlockExchange!',
    body: 'Your trading account has been activated. Secure your wallet and start trading.',
    type: 'info',
    read: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'notif-2',
    userId: 'cust-101',
    title: 'Deposit Confirmed',
    body: 'Your deposit of 1,000 USDT was successfully processed.',
    type: 'success',
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  }
];

export const MOCK_CONVERSATIONS_SEED: Conversation[] = [
  {
    id: 'conv-101',
    customerId: 'cust-101',
    customerName: 'Alex Rivera',
    customerEmail: 'trader1@gmail.com',
    lastMessageText: 'Hello support, how do I request a withdrawal?',
    lastMessageAt: new Date(Date.now() - 1800000).toISOString(),
    unreadForAdmin: true,
    unreadForCustomer: false,
    messages: [
      {
        id: 'msg-1',
        senderId: 'cust-101',
        senderName: 'Alex Rivera',
        senderRole: 'CUSTOMER',
        text: 'Hello support, how do I request a withdrawal?',
        createdAt: new Date(Date.now() - 1800000).toISOString(),
      }
    ]
  }
];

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

export function getInitialAuthState(): AuthState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        return {
          user: parsed.user || null,
          view: parsed.view || 'home',
          usersList: parsed.usersList?.length ? parsed.usersList : MOCK_USERS_SEED,
          tradesList: parsed.tradesList?.length ? parsed.tradesList : MOCK_TRADES_SEED,
          transactionsList: parsed.transactionsList?.length ? parsed.transactionsList : MOCK_TRANSACTIONS_SEED,
          notificationsList: parsed.notificationsList?.length ? parsed.notificationsList : MOCK_NOTIFICATIONS_SEED,
          conversationsList: parsed.conversationsList?.length ? parsed.conversationsList : MOCK_CONVERSATIONS_SEED,
          watchlist: parsed.watchlist || ['BTC', 'ETH', 'SOL'],
          theme: 'coinjar-exchange',
          currencyUnit: parsed.currencyUnit || 'USDT',
        };
      }
    }
  } catch (err) {
    console.error('Failed to parse auth state:', err);
  }

  return {
    user: null,
    view: 'home',
    usersList: MOCK_USERS_SEED,
    tradesList: MOCK_TRADES_SEED,
    transactionsList: MOCK_TRANSACTIONS_SEED,
    notificationsList: MOCK_NOTIFICATIONS_SEED,
    conversationsList: MOCK_CONVERSATIONS_SEED,
    watchlist: ['BTC', 'ETH', 'SOL'],
    theme: 'coinjar-exchange',
    currencyUnit: 'USDT',
  };
}

let globalState: AuthState = getInitialAuthState();
if (typeof document !== 'undefined') {
  document.documentElement.setAttribute('data-theme', globalState.theme);
}

const listeners = new Set<() => void>();

function notify() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(globalState));
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', globalState.theme);
    }
  } catch (err) {
    console.error('Failed to save state:', err);
  }
  listeners.forEach(l => l());
}

export const authStore = {
  get state() {
    return globalState;
  },

  setTheme(theme: 'coinjar-exchange' | 'dark') {
    globalState = { ...globalState, theme };
    notify();
  },

  setCurrencyUnit(currencyUnit: 'USDT' | 'IDR') {
    globalState = { ...globalState, currencyUnit };
    notify();
  },
  
  setUser(user: AuthUser | null) {
    globalState = { ...globalState, user };
    if (user) {
      // update user in usersList
      const idx = globalState.usersList.findIndex(u => u.id === user.id);
      if (idx >= 0) {
        globalState.usersList[idx] = user;
      } else {
        globalState.usersList.push(user);
      }
    }
    notify();
  },

  setView(view: View) {
    globalState = { ...globalState, view };
    notify();
  },

  navigate(view: View) {
    // Check permission gating
    const user = globalState.user;
    const authRequiredViews: View[] = [
      'trade', 'markets', 'watchlist', 'assets', 'deposit', 
      'withdraw', 'wallet', 'history', 'profile', 'notifications', 'settings'
    ];

    if (authRequiredViews.includes(view) && !user) {
      globalState = { ...globalState, view: 'login' };
    } else if (view === 'admin' && user?.role !== 'SUPER_ADMIN') {
      globalState = { ...globalState, view: 'admin-login' };
    } else if (view === 'subagent' && user?.role !== 'SUB_AGENT') {
      globalState = { ...globalState, view: 'admin-login' };
    } else {
      globalState = { ...globalState, view };
    }
    notify();
  },

  logout() {
    globalState = { ...globalState, user: null, view: 'home' };
    notify();
  },

  updateUsersList(users: AuthUser[]) {
    globalState = { ...globalState, usersList: users };
    notify();
  },

  addTrade(trade: Trade) {
    globalState = {
      ...globalState,
      tradesList: [trade, ...globalState.tradesList],
    };
    if (globalState.user && trade.userId === globalState.user.id) {
      const updatedUser = {
        ...globalState.user,
        balance: Math.max(0, globalState.user.balance - trade.amount),
      };
      authStore.setUser(updatedUser);
    } else {
      notify();
    }
  },

  settleTrade(tradeId: string, exitPrice: number, result: 'WIN' | 'LOSE' | 'DRAW', profit: number) {
    const updatedTrades = globalState.tradesList.map(t => {
      if (t.id === tradeId) {
        return {
          ...t,
          status: 'SETTLED' as const,
          exitPrice,
          result,
          profit,
          settledAt: new Date().toISOString(),
        };
      }
      return t;
    });

    const targetTrade = globalState.tradesList.find(t => t.id === tradeId);
    let updatedUser = globalState.user;

    if (targetTrade && globalState.user && targetTrade.userId === globalState.user.id) {
      let balanceDelta = 0;
      if (result === 'WIN') {
        balanceDelta = targetTrade.amount + profit;
      }
      updatedUser = {
        ...globalState.user,
        balance: globalState.user.balance + balanceDelta,
      };
    }

    globalState = {
      ...globalState,
      tradesList: updatedTrades,
      user: updatedUser,
    };
    notify();
  },

  addTransaction(tx: Transaction) {
    globalState = {
      ...globalState,
      transactionsList: [tx, ...globalState.transactionsList],
    };
    notify();
  },

  toggleWatchlist(symbol: string) {
    const current = globalState.watchlist;
    const exists = current.includes(symbol);
    const updated = exists ? current.filter(s => s !== symbol) : [...current, symbol];
    globalState = { ...globalState, watchlist: updated };
    notify();
  },

  addNotification(notif: AppNotification) {
    globalState = {
      ...globalState,
      notificationsList: [notif, ...globalState.notificationsList],
    };
    notify();
  },

  markNotificationsRead(userId: string) {
    const updated = globalState.notificationsList.map(n => 
      n.userId === userId ? { ...n, read: true } : n
    );
    globalState = { ...globalState, notificationsList: updated };
    notify();
  },

  sendSupportMessage(conversationId: string, text: string, sender: AuthUser) {
    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: sender.id,
      senderName: sender.name,
      senderRole: sender.role,
      text,
      createdAt: new Date().toISOString(),
    };

    const convs = globalState.conversationsList.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          lastMessageText: text,
          lastMessageAt: new Date().toISOString(),
          unreadForAdmin: sender.role === 'CUSTOMER',
          unreadForCustomer: sender.role !== 'CUSTOMER',
          messages: [...c.messages, newMsg],
        };
      }
      return c;
    });

    globalState = { ...globalState, conversationsList: convs };
    notify();
  },

  getOrCreateConversation(customer: AuthUser): Conversation {
    const existing = globalState.conversationsList.find(c => c.customerId === customer.id);
    if (existing) return existing;

    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      lastMessageText: 'Conversation started',
      lastMessageAt: new Date().toISOString(),
      unreadForAdmin: false,
      unreadForCustomer: false,
      messages: [],
    };

    globalState = {
      ...globalState,
      conversationsList: [newConv, ...globalState.conversationsList],
    };
    notify();
    return newConv;
  }
};

export function useAuth() {
  const [state, setState] = useState<AuthState>(authStore.state);

  useEffect(() => {
    const listener = () => setState({ ...authStore.state });
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    user: state.user,
    view: state.view,
    theme: state.theme,
    currencyUnit: state.currencyUnit,
    usersList: state.usersList,
    tradesList: state.tradesList,
    transactionsList: state.transactionsList,
    notificationsList: state.notificationsList,
    conversationsList: state.conversationsList,
    watchlist: state.watchlist,
    setTheme: authStore.setTheme,
    setCurrencyUnit: authStore.setCurrencyUnit,
    setUser: authStore.setUser,
    setView: authStore.setView,
    navigate: authStore.navigate,
    logout: authStore.logout,
    updateUsersList: authStore.updateUsersList,
    addTrade: authStore.addTrade,
    settleTrade: authStore.settleTrade,
    addTransaction: authStore.addTransaction,
    toggleWatchlist: authStore.toggleWatchlist,
    addNotification: authStore.addNotification,
    markNotificationsRead: authStore.markNotificationsRead,
    sendSupportMessage: authStore.sendSupportMessage,
    getOrCreateConversation: authStore.getOrCreateConversation,
  };
}
