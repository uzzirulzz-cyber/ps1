import React, { useState } from 'react';
import { useAuth } from '../../lib/auth-store';
import { Lock, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export function PasswordChangeModal() {
  const { user, setUser } = useAuth();
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  if (!user || !user.mustChangePassword) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPass || newPass.length < 6) return toast.error('New password must be at least 6 characters.');
    if (newPass !== confirmPass) return toast.error('Passwords do not match.');

    setUser({ ...user, mustChangePassword: false });
    toast.success('Password changed successfully! You may now access your staff portal.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050b18]/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-md w-full p-8 rounded-3xl bx-glass border border-amber-500/50 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">First Login Password Change</h2>
          <p className="text-xs text-gray-300">
            For security compliance, you must set a new password for your staff account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">New Staff Password</label>
            <input
              type="password"
              required
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#050b18]/90 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Confirm Password</label>
            <input
              type="password"
              required
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#050b18]/90 border border-white/15 focus:border-[#007bff] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl text-xs font-bold text-white bx-blue-gradient bx-glow hover:opacity-95"
          >
            Update Password & Proceed
          </button>
        </form>

      </div>
    </div>
  );
}
