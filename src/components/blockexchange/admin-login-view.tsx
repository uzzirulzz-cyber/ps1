import React, { useState } from 'react';
import { useAuth, SUPER_ADMIN_USER, SEEDED_SUB_AGENTS } from '../../lib/auth-store';
import { Logo } from './logo';
import { ShieldCheck, Lock, Mail, Users, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export function AdminLoginView() {
  const { setUser, navigate } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Please enter email and password.');

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      const trimmedEmail = email.trim().toLowerCase();

      // Check Super Admin
      if (
        trimmedEmail.startsWith('support@blockexchange') || 
        trimmedEmail === 'admin' || 
        trimmedEmail === 'admin@blockexchange.buzz' ||
        trimmedEmail === 'support@blockexchange.buzz'
      ) {
        setUser({ ...SUPER_ADMIN_USER, lastLoginAt: new Date().toISOString() });
        toast.success('Super Admin authenticated successfully.');
        navigate('admin');
        return;
      }

      // Check Sub-Agents
      const saMatch = SEEDED_SUB_AGENTS.find(sa => sa.email.toLowerCase() === trimmedEmail);
      if (saMatch) {
        const subUser = {
          id: `subagent-${saMatch.code}`,
          uid: `AG-${saMatch.code}`,
          email: saMatch.email,
          name: saMatch.name,
          role: 'SUB_AGENT' as const,
          balance: 50000,
          frozenFunds: 0,
          vipLevel: 5,
          kycStatus: 'VERIFIED' as const,
          status: 'ACTIVE' as const,
          walletLocked: false,
          mustChangePassword: password === 'default', // Force password modal test
          invitationCode: saMatch.code,
          registeredAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        };
        setUser(subUser);
        toast.success(`Sub-Agent ${saMatch.name} logged in.`);
        navigate('subagent');
        return;
      }

      toast.error('Invalid staff credentials. Try seeded staff accounts below.');
    }, 600);
  };

  const handleFillAdmin = () => {
    setEmail('support@blockexchange');
    setPassword('admin11111');
  };

  const handleFillSubAgent = (saEmail: string) => {
    setEmail(saEmail);
    setPassword('default');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bx-grid-bg">
      <div className="max-w-md w-full p-8 rounded-3xl bx-glass border border-[#2196f3]/40 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <Logo size="lg" className="justify-center" showTagline />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#007bff]/20 border border-[#007bff] text-xs font-bold text-[#00d2ff] mt-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Staff Portal Portal</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Staff Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@blockexchange.buzz"
                className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Authenticating...' : 'Access Staff Portal'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Seed Buttons for Testing */}
        <div className="border-t border-white/10 pt-4 space-y-2">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider text-center">Seeded Staff Credentials</p>
          
          <button
            onClick={handleFillAdmin}
            className="w-full text-left p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#007bff] flex items-center justify-between text-xs transition-colors"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
              <div>
                <p className="font-bold text-white">Super Admin</p>
                <p className="text-[10px] text-gray-400">support@blockexchange</p>
              </div>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono">admin11111</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            {SEEDED_SUB_AGENTS.slice(0, 2).map((sa, idx) => (
              <button
                key={idx}
                onClick={() => handleFillSubAgent(sa.email)}
                className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400 text-left text-xs transition-colors"
              >
                <div className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <Users className="w-3.5 h-3.5" />
                  <span>{sa.code}</span>
                </div>
                <p className="text-[10px] text-gray-400 truncate mt-0.5">{sa.email}</p>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
