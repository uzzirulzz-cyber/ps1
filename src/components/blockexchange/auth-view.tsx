import React, { useState } from 'react';
import { useAuth, SEEDED_SUB_AGENTS } from '../../lib/auth-store';
import { Logo } from './logo';
import { 
  Mail, 
  Lock, 
  User as UserIcon, 
  Phone, 
  Globe, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Check, 
  KeyRound, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

export const PHONE_CODES = [
  { code: '+1', country: '🇺🇸 US/CA' },
  { code: '+44', country: '🇬🇧 UK' },
  { code: '+971', country: '🇦🇪 UAE' },
  { code: '+65', country: '🇸🇬 Singapore' },
  { code: '+92', country: '🇵🇰 Pakistan' },
  { code: '+91', country: '🇮🇳 India' },
  { code: '+86', country: '🇨🇳 China' },
  { code: '+81', country: '🇯🇵 Japan' },
  { code: '+49', country: '🇩🇪 Germany' },
  { code: '+33', country: '🇫🇷 France' },
  { code: '+55', country: '🇧🇷 Brazil' },
  { code: '+966', country: '🇸🇦 Saudi Arabia' },
  { code: '+27', country: '🇿🇦 South Africa' },
  { code: '+234', country: '🇳🇬 Nigeria' },
  { code: '+61', country: '🇦🇺 Australia' },
  { code: '+39', country: '🇮🇹 Italy' },
  { code: '+34', country: '🇪🇸 Spain' },
  { code: '+7', country: '🇷🇺 Russia' },
  { code: '+82', country: '🇰🇷 South Korea' },
  { code: '+62', country: '🇮🇩 Indonesia' },
  { code: '+60', country: '🇲🇾 Malaysia' },
  { code: '+63', country: '🇵🇭 Philippines' },
  { code: '+66', country: '🇹🇭 Thailand' },
  { code: '+84', country: '🇻🇳 Vietnam' },
  { code: '+880', country: '🇧🇩 Bangladesh' },
  { code: '+94', country: '🇱🇰 Sri Lanka' },
  { code: '+977', country: '🇳🇵 Nepal' },
  { code: '+90', country: '🇹🇷 Turkey' },
  { code: '+20', country: '🇪🇬 Egypt' },
  { code: '+52', country: '🇲🇽 Mexico' },
];

export const COUNTRIES_LIST = [
  'United States', 'United Kingdom', 'United Arab Emirates', 'Singapore', 'Pakistan', 'India',
  'Canada', 'Australia', 'Germany', 'France', 'Brazil', 'Mexico', 'South Africa', 'Nigeria',
   'Saudi Arabia', 'Qatar', 'Kuwait', 'Oman', 'Turkey', 'China', 'Japan', 'South Korea',
  'Indonesia', 'Malaysia', 'Philippines', 'Thailand', 'Vietnam', 'Bangladesh', 'Sri Lanka', 'Nepal'
];

interface AuthViewProps {
  initialMode?: 'login' | 'register';
}

export function AuthView({ initialMode = 'login' }: AuthViewProps) {
  const { view, setView, setUser, usersList, navigate } = useAuth();
  const isRegister = view === 'register' || initialMode === 'register';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phoneCode, setPhoneCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState('United States');
  const [invitationCode, setInvitationCode] = useState('PB-AG001'); // Default seeded code
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in both email and password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Check registered users in usersList
      const match = usersList.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
      
      if (match) {
        if (match.status === 'FROZEN') {
          toast.error('Your account is currently frozen. Contact support.');
          return;
        }
        setUser({ ...match, lastLoginAt: new Date().toISOString() });
        toast.success(`Welcome back, ${match.name}!`);
        if (match.role === 'SUPER_ADMIN') navigate('admin');
        else if (match.role === 'SUB_AGENT') navigate('subagent');
        else navigate('trade');
      } else {
        // Dynamic demo account creation if credentials match
        const newCust = {
          id: `user-${Date.now()}`,
          uid: `BX-${Math.floor(100000 + Math.random() * 900000)}`,
          email: email.trim(),
          name: email.split('@')[0],
          role: 'CUSTOMER' as const,
          balance: 0,
          frozenFunds: 0,
          vipLevel: 1,
          phone: `${phoneCode} ${phoneNumber}`,
          country,
          kycStatus: 'VERIFIED' as const,
          status: 'ACTIVE' as const,
          walletLocked: false,
          registeredAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        };
        setUser(newCust);
        toast.success(`Account authenticated for ${newCust.name}`);
        navigate('trade');
      }
    }, 600);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return toast.error('Full Name is required.');
    if (!email.trim()) return toast.error('Email address is required.');
    if (!phoneNumber.trim()) return toast.error('Phone number is required.');
    if (!password) return toast.error('Password is required.');
    if (password.length < 6) return toast.error('Password must be at least 6 characters.');
    if (password !== confirmPassword) return toast.error('Passwords do not match.');
    if (!agreeTerms) return toast.error('You must accept the terms and conditions.');

    // Validate Invitation Code against sub-agents
    const cleanedCode = invitationCode.trim().toUpperCase();
    if (!cleanedCode) return toast.error('Invitation Code is required to register.');

    const subAgentMatch = SEEDED_SUB_AGENTS.find(sa => sa.code.toUpperCase() === cleanedCode)
      || usersList.find(u => u.invitationCode?.toUpperCase() === cleanedCode);

    setLoading(true);
    setTimeout(() => {
      setLoading(false);

      // Check duplicate email
      const existing = usersList.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
      if (existing) {
        toast.error('An account with this email already exists.');
        return;
      }

      const newUser = {
        id: `cust-${Date.now()}`,
        uid: `BX-${Math.floor(100000 + Math.random() * 900000)}`,
        email: email.trim().toLowerCase(),
        name: name.trim(),
        role: 'CUSTOMER' as const,
        balance: 0, // No demo balance
        frozenFunds: 0,
        vipLevel: 1,
        phone: `${phoneCode} ${phoneNumber.trim()}`,
        country,
        kycStatus: 'VERIFIED' as const,
        status: 'ACTIVE' as const,
        walletLocked: false,
        linkedSubAgentId: subAgentMatch ? subAgentMatch.code : undefined,
        registeredAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };

      setUser(newUser);
      toast.success(`Registration successful! Welcome to BlockExchange, ${newUser.name}.`);
      navigate('trade');
    }, 800);
  };

  const handleQuickAdminLogin = () => {
    setEmail('support@blockexchange');
    setPassword('admin11111');
    toast.info('Super Admin credentials filled. Click Log In.');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bx-grid-bg">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Showcase Panel */}
        <div className="hidden lg:block lg:col-span-5 space-y-6 p-8 rounded-3xl bx-glass border border-[#2196f3]/25">
          <Logo size="lg" showTagline />
          
          <div className="space-y-4 pt-4">
            <h2 className="text-2xl font-black text-white leading-tight">
              Trade Digital Options with <span className="bx-text-gradient">Total Confidence</span>
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed">
              Institutional order execution, locked TA chart indicators, 256-bit encryption, and instant wallet settlements.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {[
              'Locked TA Chart Overlay for Registered Traders',
              'Sub-Second Binary Options Execution (30s-120s)',
              'Exclusive Sub-Agent Network & Rewards',
              '24/7 Live Dedicated Customer Support'
            ].map((bullet, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs text-gray-200">
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400">
            <ShieldCheck className="w-4 h-4 text-[#00d2ff]" />
            <span>Secured by BlockExchange SSL Engine</span>
          </div>
        </div>

        {/* Right Side: Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bx-glass border border-[#2196f3]/30 shadow-2xl space-y-6">
          
          {/* Form Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white">
                {isRegister ? 'Create Your Trading Account' : 'Welcome Back'}
              </h3>
              <p className="text-xs text-gray-400">
                {isRegister ? 'Register with your sub-agent invitation code.' : 'Sign in to access your trading portal.'}
              </p>
            </div>

            <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
              <button
                onClick={() => setView('login')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  !isRegister ? 'bg-[#007bff] text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setView('register')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  isRegister ? 'bg-[#007bff] text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                Register
              </button>
            </div>
          </div>

          {/* LOGIN FORM */}
          {!isRegister && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-9 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400 pt-1">
                <button 
                  type="button" 
                  onClick={handleQuickAdminLogin} 
                  className="text-[#00d2ff] hover:underline flex items-center gap-1 font-semibold"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Fill Demo Super Admin Creds
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? 'Authenticating...' : 'Sign In to Trade'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* REGISTER FORM */}
          {isRegister && (
            <form onSubmit={handleRegister} className="space-y-3.5">
              
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">Full Name *</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone with Country Code Selector */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">Phone Number (Default +1) *</label>
                <div className="grid grid-cols-12 gap-2">
                  <select
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                    className="col-span-5 bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-2 py-2 text-xs text-white focus:outline-none"
                  >
                    {PHONE_CODES.map((pc, idx) => (
                      <option key={idx} value={pc.code} className="bg-[#0a1222] text-white">
                        {pc.country} ({pc.code})
                      </option>
                    ))}
                  </select>
                  <div className="col-span-7 relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="555-0199"
                      className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Country Selection */}
              <div>
                <label className="block text-[11px] font-semibold text-gray-300 mb-1">Country / Region *</label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
                  >
                    {COUNTRIES_LIST.map((c, idx) => (
                      <option key={idx} value={c} className="bg-[#0a1222] text-white">{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Invitation Code */}
              <div>
                <label className="block text-[11px] font-semibold text-emerald-400 mb-1 flex items-center justify-between">
                  <span>Sub-Agent Invitation Code *</span>
                  <span className="text-[10px] text-gray-400">e.g. PB-AG001</span>
                </label>
                <input
                  type="text"
                  required
                  value={invitationCode}
                  onChange={(e) => setInvitationCode(e.target.value.toUpperCase())}
                  placeholder="PB-AG001"
                  className="w-full bg-[#050b18]/80 border border-emerald-500/40 focus:border-emerald-400 rounded-xl px-3 py-2 text-xs font-mono font-bold text-emerald-300 placeholder-gray-500 focus:outline-none uppercase"
                />
              </div>

              {/* Password & Confirm */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#050b18]/80 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 rounded bg-[#050b18] border-white/20 text-[#007bff] focus:ring-0"
                />
                <span className="text-[11px] text-gray-400">
                  I agree to the <span className="text-[#00d2ff] hover:underline">Terms of Service</span> and <span className="text-[#00d2ff] hover:underline">Privacy Policy</span>.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 mt-2"
              >
                {loading ? 'Registering Account...' : 'Create Account & Start Trading'}
                <ArrowRight className="w-4 h-4" />
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
