
import React, { useState } from 'react';
import { Landmark, Mail, User, Lock, ArrowRight, Loader2 } from 'lucide-react';

interface RegistrationProps {
  onRegister: (name: string, email: string) => void;
  onClose: () => void;
  isLoading?: boolean;
}

const Registration: React.FC<RegistrationProps> = ({ onRegister, onClose, isLoading = false }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && !isLoading) {
      onRegister(name, email);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-terracotta-900/20 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative w-full max-w-md glass p-8 md:p-10 rounded-[2.5rem] border border-amber-500/20 shadow-2xl animate-in fade-in zoom-in duration-300">
        {!isLoading && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
          >
            ✕
          </button>
        )}

        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-4 border border-amber-500/20">
            <Landmark className="w-8 h-8 text-amber-500" />
          </div>
          <h2 className="text-3xl font-bold serif text-center">Join the Dharohar</h2>
          <p className="text-slate-400 text-center text-sm mt-2">Become a guardian of digital heritage</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                required
                disabled={isLoading}
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Maharana Pratap"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-amber-500/50 transition-all disabled:opacity-50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                required
                disabled={isLoading}
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pratap@mewar.gov"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-amber-500/50 transition-all disabled:opacity-50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">Vault Key (Password)</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                required
                disabled={isLoading}
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-amber-500/50 transition-all disabled:opacity-50"
              />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl gold-glow active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Connecting to Server...
                </>
              ) : (
                <>
                  Enter the Sanctuary
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-6">
            By entering, you agree to our <span className="text-amber-500/80 cursor-pointer">Heritage Terms</span> and <span className="text-amber-500/80 cursor-pointer">Privacy Protocols</span>.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Registration;
