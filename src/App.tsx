/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAuth } from './lib/auth-store';
import { Navbar } from './components/blockexchange/navbar';
import { Footer } from './components/blockexchange/footer';
import { HomeView } from './components/blockexchange/home-view';
import { AuthView } from './components/blockexchange/auth-view';
import { AdminLoginView } from './components/blockexchange/admin-login-view';
import { TradeView } from './components/blockexchange/trade-view';
import { 
  MarketsView, 
  WatchlistView, 
  AssetsView, 
  DepositView, 
  WithdrawView, 
  HistoryView, 
  ProfileView, 
  NotificationsView, 
  SettingsView 
} from './components/blockexchange/extra-views';
import { AdminView } from './components/blockexchange/admin-view';
import { SubAgentView } from './components/blockexchange/subagent-view';
import { SupportChatWidget } from './components/blockexchange/support-chat';
import { PasswordChangeModal } from './components/blockexchange/password-modal';
import { Toaster } from 'sonner';

export default function App() {
  const { view } = useAuth();

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeView />;
      case 'login':
        return <AuthView initialMode="login" />;
      case 'register':
        return <AuthView initialMode="register" />;
      case 'admin-login':
        return <AdminLoginView />;
      case 'trade':
        return <TradeView />;
      case 'markets':
        return <MarketsView />;
      case 'watchlist':
        return <WatchlistView />;
      case 'assets':
        return <AssetsView />;
      case 'deposit':
        return <DepositView />;
      case 'withdraw':
        return <WithdrawView />;
      case 'wallet':
        return <AssetsView />;
      case 'history':
        return <HistoryView />;
      case 'profile':
        return <ProfileView />;
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <SettingsView />;
      case 'admin':
        return <AdminView />;
      case 'subagent':
        return <SubAgentView />;
      default:
        return <HomeView />;
    }
  };

  const isStaffView = view === 'admin' || view === 'subagent' || view === 'admin-login';

  return (
    <div className="min-h-screen flex flex-col bg-[#050b18] text-[#e0e0e0] font-sans selection:bg-[#007bff] selection:text-white">
      <Toaster position="top-right" richColors />
      
      <Navbar />

      <main className="flex-1">
        {renderView()}
      </main>

      {!isStaffView && <Footer />}

      {!isStaffView && <SupportChatWidget />}

      <PasswordChangeModal />
    </div>
  );
}
