import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Chrome, 
  Github, 
  Mail, 
  Lock, 
  ChevronRight, 
  Sparkles, 
  Cpu,
  Fingerprint,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

export const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'social' | 'email'>('social');

  const handleProviderLogin = async (provider: 'google' | 'github') => {
    await login(provider);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login('email', email, password);
  };

  return (
    <div className="min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center p-6 relative">
      {/* Background HD Brain Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-20 scale-100"
        style={{
          backgroundImage: 'url("/assets/login-bg-user.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'none'
        }}
      />
      
      {/* Animated Overlay Gradients */}
      <div className="absolute inset-0 z-1 bg-gradient-to-tr from-black via-black/80 to-primary/10" />

      {/* Glass Panel Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
        className="relative z-10 w-full max-w-xl bg-surface/40 backdrop-blur-3xl border border-white/10 rounded-[4rem] p-12 md:p-16 shadow-[0_0_80px_rgba(0,0,0,0.5)] flex flex-col items-center"
      >
        <div className="absolute -top-12 w-24 h-24 rounded-[2rem] bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 border-4 border-[#050505]">
          <BrainCircuit size={48} className="text-white" />
        </div>

        <div className="text-center mt-8 mb-12 space-y-3">
          <h1 className="text-5xl font-black tracking-tighter text-white">Initialize Sync</h1>
          <p className="text-on-surface-variant text-lg">Access your cognitive vault and neural pathways.</p>
        </div>

        <div className="w-full space-y-8">
           <div className="flex bg-surface-low/50 p-1.5 rounded-2xl gap-2">
             <TabButton label="Social Identity" active={activeTab === 'social'} onClick={() => setActiveTab('social')} />
             <TabButton label="Secure Email" active={activeTab === 'email'} onClick={() => setActiveTab('email')} />
           </div>

           <AnimatePresence mode="wait">
             {activeTab === 'social' ? (
               <motion.div 
                key="social"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
               >
                 <SocialButton 
                    icon={Chrome} 
                    label="Continue with Neural Google" 
                    color="bg-white/5 border-white/10 hover:bg-white/10"
                    onClick={() => handleProviderLogin('google')}
                    loading={loading}
                 />
                 <SocialButton 
                    icon={Github} 
                    label="Handshake with Github OSS" 
                    color="bg-[#24292e] hover:brightness-110"
                    onClick={() => handleProviderLogin('github')}
                    loading={loading}
                 />
                 <p className="text-[10px] text-on-surface-variant uppercase tracking-[0.3em] font-black pt-4 text-center">Protocol AES-256 Compliant</p>
               </motion.div>
             ) : (
               <motion.div 
                key="email"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
               >
                 <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant ml-2">Email Address</label>
                       <div className="relative">
                          <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                          <input 
                            type="email" 
                            required
                            placeholder="alex@cognitive.lab"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-surface-low border border-white/5 rounded-2xl py-5 pl-16 pr-6 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-black text-on-surface-variant ml-2">Access Pattern</label>
                       <div className="relative">
                          <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                          <input 
                            type="password" 
                            required
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-surface-low border border-white/5 rounded-2xl py-5 pl-16 pr-6 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          />
                       </div>
                    </div>
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 rounded-2xl primary-gradient text-on-primary-container font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95 disabled:opacity-50"
                    >
                        Initialize Backend Session
                    </button>
                 </form>
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        <div className="mt-16 flex items-center gap-12 text-on-surface-variant">
            <Feature icon={Fingerprint} label="Bio Auth" />
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <Feature icon={ShieldCheck} label="Encrypted" />
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <Feature icon={Sparkles} label="Cognitive" />
        </div>
      </motion.div>

      {/* Interactive Micro-particles or subtle elements can go here */}
    </div>
  );
};

const TabButton = ({ label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={cn(
        "flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
        active ? "bg-surface text-primary shadow-lg shadow-black/20" : "text-on-surface-variant hover:text-white"
    )}
  >
    {label}
  </button>
);

const SocialButton = ({ icon: Icon, label, color, onClick, loading }: any) => (
  <button 
    onClick={onClick}
    disabled={loading}
    className={cn(
        "w-full flex items-center justify-between px-8 py-5 rounded-2xl border transition-all active:scale-95 relative overflow-hidden group disabled:opacity-50",
        color
    )}
  >
    <div className="flex items-center gap-4">
        <Icon size={20} />
        <span className="text-sm font-bold tracking-tight">{label}</span>
    </div>
    <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
    {loading && (
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
    )}
  </button>
);

const Feature = ({ icon: Icon, label }: any) => (
  <div className="flex flex-col items-center gap-2">
    <Icon size={20} className="text-white/30" />
    <span className="text-[8px] font-black uppercase tracking-[0.2em]">{label}</span>
  </div>
);
