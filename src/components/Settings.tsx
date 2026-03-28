import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Bell, 
  Shield, 
  Zap, 
  Globe, 
  Moon, 
  Sun, 
  Palette, 
  Key, 
  Cpu,
  Check,
  Mail,
  Lock,
  EyeOff,
  Database,
  Download,
  Trash2,
  Wind,
  Layers,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

type SettingsTabType = 'profile' | 'theme' | 'privacy' | 'automation';

export const SettingsView: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<SettingsTabType>('profile');
  
  // Settings States
  const [email, setEmail] = useState(user?.email || 'chaigowda057@gmail.com');
  const [theme, setTheme] = useState('obsidian');
  const [backgroundIntensity, setBackgroundIntensity] = useState(60);
  const [glassmorphism, setGlassmorphism] = useState(40);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile & Identity', icon: User },
    { id: 'theme', label: 'Theme Engine', icon: Palette },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'automation', label: 'Automation & API', icon: Cpu },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700 max-w-6xl mx-auto pb-20">
      <div className="space-y-4">
        <h1 className="text-6xl font-black tracking-tighter text-on-surface">Configuration</h1>
        <p className="text-on-surface-variant text-xl leading-relaxed max-w-2xl">
          Calibrate your cognitive sanctuary. Manage neural synchronization protocols and interface aesthetics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-4">
          <nav className="flex flex-col gap-2 p-2 bg-surface-low/50 rounded-[2rem] border border-outline-variant/10 backdrop-blur-sm">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTabType)}
                className={cn(
                  "flex items-center gap-4 px-6 py-5 rounded-2xl transition-all duration-300 relative group overflow-hidden",
                  activeTab === tab.id 
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/20" 
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-high/50"
                )}
              >
                <tab.icon size={20} className={cn("relative z-10", activeTab === tab.id ? "scale-110" : "opacity-70 group-hover:opacity-100")} />
                <span className="text-xs uppercase tracking-[0.2em] font-black relative z-10">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTabBackground"
                    className="absolute inset-0 bg-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </nav>
          
          <div className="p-8 bg-surface-low rounded-[2rem] border border-outline-variant/10 space-y-4">
            <div className="flex items-center gap-3 text-tertiary">
              <Zap size={18} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest">System Health</span>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
                    <span>MEMORY SYNC</span>
                    <span className="text-primary">ACTIVE</span>
                </div>
                <div className="h-1 bg-surface-highest rounded-full overflow-hidden">
                    <div className="h-full w-[84%] bg-primary rounded-full" />
                </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "circOut" }}
              className="space-y-12"
            >
              {activeTab === 'profile' && (
                <section className="space-y-10">
                  <SectionTitle title="Profile & Identity" />
                  <div className="flex flex-col md:flex-row items-center gap-10 p-10 bg-surface-low rounded-[3rem] border border-outline-variant/5">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-primary/20 p-1">
                        <img src={user?.avatar || "https://picsum.photos/seed/alex/300/300"} alt="Avatar" className="w-full h-full object-cover rounded-[2rem]" referrerPolicy="no-referrer" />
                      </div>
                      <button className="absolute -bottom-2 -right-2 p-3 bg-primary text-on-primary rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-transform border-4 border-surface">
                        <Palette size={18} />
                      </button>
                    </div>
                    <div className="space-y-3 text-center md:text-left flex-1">
                      <h4 className="text-4xl font-black tracking-tight text-on-surface">{user?.name || "Alex Chen"}</h4>
                      <div className="flex items-center gap-3 justify-center md:justify-start">
                        <span className="text-on-surface-variant text-lg">{user?.email || "alex.chen@cognitive.lab"}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Verified Session</span>
                      </div>
                      <div className="flex gap-2 mt-4 justify-center md:justify-start">
                        <Badge label={user?.role || "Pro Member"} color="bg-primary/10 text-primary" />
                        <Badge label={`Archivist Lvl ${user?.level || 1}`} color="bg-tertiary/10 text-tertiary" />
                      </div>
                    </div>
                    <button 
                        onClick={logout}
                        className="px-8 py-4 bg-red-400/10 text-red-400 font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-red-400 hover:text-white transition-all border border-red-400/20"
                    >
                        Terminate Session
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    <InputGroup label="Full Name" placeholder={user?.name || "Alex Chen"} icon={User} />
                    <InputGroup label="Public Alias" placeholder="chen_archivist" icon={Globe} />
                    <InputGroup 
                        label="Email Address" 
                        value={user?.email || email} 
                        onChange={(e: any) => setEmail(e.target.value)} 
                        icon={Mail} 
                        readOnly={user?.loginMethod === 'email'}
                    />
                    {user?.loginMethod === 'email' && (
                        <InputGroup 
                            label="Login Password" 
                            value={user?.password || '••••••••'} 
                            icon={Lock} 
                            readOnly
                        />
                    )}
                    <InputGroup label="Organization" placeholder="Independent Research" icon={Lock} />
                  </div>
                </section>
              )}

              {activeTab === 'theme' && (
                <section className="space-y-12">
                  <SectionTitle title="Theme Engine" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ThemeCard 
                        label="Obsidian Logic" 
                        active={theme === 'obsidian'} 
                        onClick={() => setTheme('obsidian')}
                        color="bg-[#0f0f0f]" 
                        sub="Deep high-contrast onyx"
                    />
                    <ThemeCard 
                        label="Neural Static" 
                        active={theme === 'static'} 
                        onClick={() => setTheme('static')}
                        color="bg-[#1c1b1f]" 
                        sub="Soft grayscale interface"
                    />
                    <ThemeCard 
                        label="Electric Bloom" 
                        active={theme === 'bloom'} 
                        onClick={() => setTheme('bloom')}
                        color="bg-primary-container" 
                        sub="Vibrant tinted panels"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <SliderGroup 
                        label="Neural Matrix Intensity" 
                        icon={Wind}
                        value={backgroundIntensity} 
                        onChange={setBackgroundIntensity} 
                        description="Controls the opacity and density of the 3D-rotating background network."
                    />
                    <SliderGroup 
                        label="Glassmorphism Depth" 
                        icon={Layers}
                        value={glassmorphism} 
                        onChange={setGlassmorphism} 
                        description="Adjusts the blur and transparency levels of application containers."
                    />
                  </div>

                  <div className="flex items-center justify-between p-8 bg-surface-low rounded-[2.5rem] border border-outline-variant/10">
                    <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold">Dynamic Hue Response</h4>
                            <p className="text-xs text-on-surface-variant">Background color shifts based on mouse proximity and activity.</p>
                        </div>
                    </div>
                    <button className="px-6 py-3 bg-surface-highest rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all">
                        Active
                    </button>
                  </div>
                </section>
              )}

              {activeTab === 'privacy' && (
                <section className="space-y-10">
                  <SectionTitle title="Privacy & Security" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-8 bg-surface-low rounded-[2.5rem] border border-outline-variant/10 space-y-6">
                        <div className="flex items-center gap-4 text-emerald-500">
                            <Lock size={24} />
                            <h4 className="font-bold text-lg">Encryption Standard</h4>
                        </div>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Your knowledge base is encrypted locally using AES-256 before synchronization.</p>
                        <button className="w-full py-4 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-500/5 transition-colors">
                            Manage Keys
                        </button>
                    </div>

                    <div className="p-8 bg-surface-low rounded-[2.5rem] border border-outline-variant/10 space-y-6">
                        <div className="flex items-center gap-4 text-primary">
                            <EyeOff size={24} />
                            <h4 className="font-bold text-lg">Stealth Mode</h4>
                        </div>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Hides sensitive lesson titles and summaries during public sessions.</p>
                        <button className="w-full py-4 bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-primary/10">
                            Enable Logic
                        </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <SectionSubTitle title="Data Management" icon={Database} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ActionButton icon={Download} label="Export Knowledge Base" sub="Download as JSON/Markdown archive" />
                        <ActionButton icon={Trash2} label="Purge Neural Record" sub="Irreversibly delete all synced data" color="text-red-400 border-red-400/20 hover:bg-red-400/5 px-2" />
                    </div>
                  </div>
                </section>
              )}

              {activeTab === 'automation' && (
                <section className="space-y-10">
                   <div className="flex items-center justify-between">
                     <SectionTitle title="Automation & API" />
                     <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-2 border border-emerald-500/20">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        n8n Local Node Connected
                     </span>
                   </div>
                   
                   <div className="p-10 bg-surface-low rounded-[3rem] border border-outline-variant/5 space-y-10">
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="space-y-2">
                           <h4 className="text-xl font-bold">Primary API Endpoint</h4>
                           <p className="text-sm text-on-surface-variant max-w-md italic">Use this key to programmatically inject lessons from external tools like Notion, Readwise, or Obsidian.</p>
                        </div>
                        <button className="px-8 py-4 bg-surface-highest rounded-2xl text-[10px] font-black uppercase tracking-widest border border-outline-variant/20 hover:bg-primary hover:text-on-primary transition-all self-start">
                           Generate New Handshake
                        </button>
                      </div>

                      <div className="relative group">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-primary">
                          <Key size={18} />
                        </div>
                        <input 
                          type="password" 
                          value="MNEMO-AUTH-6782-X921-HYDRA-SYNC" 
                          readOnly 
                          className="w-full bg-surface-high border border-outline-variant/10 rounded-2xl py-6 pl-16 pr-6 text-sm font-mono text-primary flex items-center"
                        />
                        <button className="absolute inset-y-0 right-6 flex items-center text-primary text-[10px] font-black uppercase tracking-[0.2em] hover:brightness-125 transition-all">
                          Copy Sync Key
                        </button>
                      </div>
                   </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Persistent Save Footer */}
          <div className="mt-16 pt-12 border-t border-outline-variant/10 flex flex-wrap gap-4">
            <button className="px-12 py-5 primary-gradient text-on-primary-container font-black rounded-full shadow-2xl shadow-primary/30 hover:scale-[1.03] transition-transform active:scale-95 text-xs uppercase tracking-widest">
              Push Protocol Changes
            </button>
            <button className="px-12 py-5 bg-surface-high text-on-surface font-black rounded-full border border-outline-variant/20 hover:bg-surface-highest transition-colors text-xs uppercase tracking-widest">
              Revert to Factory Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub Components
const SectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-3xl font-black tracking-tighter border-l-4 border-primary pl-6 py-1">{title}</h3>
);

const SectionSubTitle = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <div className="flex items-center gap-3 text-on-surface-variant mb-6 px-1">
    <Icon size={18} />
    <h4 className="text-sm font-black uppercase tracking-[0.2em]">{title}</h4>
  </div>
);

const Badge = ({ label, color }: { label: string; color: string }) => (
  <span className={cn("px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-xl border border-transparent self-center", color)}>
    {label}
  </span>
);

const InputGroup = ({ label, placeholder, value, onChange, icon: Icon }: any) => (
  <div className="space-y-3 group">
    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-4 group-focus-within:text-primary transition-colors">{label}</label>
    <div className="relative">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-on-surface-variant group-focus-within:text-primary transition-colors">
            <Icon size={18} />
        </div>
        <input 
            type="text" 
            value={value}
            onChange={onChange}
            placeholder={placeholder} 
            className="w-full bg-surface-low border border-outline-variant/10 rounded-2xl py-5 pl-16 pr-6 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all focus:bg-surface-high"
        />
    </div>
  </div>
);

const ThemeCard = ({ label, active, onClick, color, sub }: any) => (
  <button 
    onClick={onClick}
    className={cn(
        "p-6 rounded-[2.5rem] border-2 transition-all duration-500 scale-100 active:scale-95 text-left flex flex-col gap-6",
        active ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" : "border-outline-variant/10 hover:border-primary/20 bg-surface-low"
    )}
  >
    <div className={cn("w-full aspect-[16/10] rounded-[1.5rem] shadow-inner relative overflow-hidden", color)}>
        {active && (
            <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-on-primary-container text-primary flex items-center justify-center shadow-lg">
                    <Check size={24} />
                </div>
            </div>
        )}
    </div>
    <div className="space-y-1">
      <p className="text-xs font-black uppercase tracking-widest">{label}</p>
      <p className="text-[10px] text-on-surface-variant font-medium">{sub}</p>
    </div>
  </button>
);

const SettingsToggle = ({ icon: Icon, title, description, active, onToggle }: any) => (
  <div className="p-8 bg-surface-low rounded-[2.5rem] border border-outline-variant/5 flex items-start gap-6 group hover:border-primary/20 transition-all">
    <div className={cn(
        "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors",
        active ? "bg-primary text-on-primary" : "bg-surface-highest text-on-surface-variant"
    )}>
      <Icon size={24} />
    </div>
    <div className="space-y-2 flex-1">
      <h4 className="font-bold">{title}</h4>
      <p className="text-xs text-on-surface-variant leading-relaxed">{description}</p>
    </div>
    <button 
        onClick={onToggle}
        className={cn(
            "w-16 h-8 rounded-full relative transition-all duration-300",
            active ? "bg-primary" : "bg-surface-highest"
        )}
    >
        <div className={cn(
            "absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300",
            active ? "left-9" : "left-1"
        )} />
    </button>
  </div>
);

const SliderGroup = ({ label, icon: Icon, value, onChange, description }: any) => (
    <div className="p-10 bg-surface-low rounded-[3rem] border border-outline-variant/10 space-y-6">
        <div className="flex items-center justify-between">
            <div className="flex gap-4 items-center">
                <Icon size={20} className="text-primary" />
                <h4 className="font-bold text-lg uppercase tracking-tight">{label}</h4>
            </div>
            <span className="text-2xl font-black text-primary">{value}%</span>
        </div>
        <input 
            type="range" 
            min="0" 
            max="100" 
            value={value} 
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full accent-primary h-2 bg-surface-highest rounded-full cursor-pointer"
        />
        <p className="text-xs text-on-surface-variant leading-relaxed italic">{description}</p>
    </div>
);

const ActionButton = ({ icon: Icon, label, sub, color }: any) => (
    <button className={cn(
        "p-8 rounded-[2.5rem] bg-surface-low border border-outline-variant/10 text-left flex items-center gap-6 group transition-all hover:-translate-y-1 hover:shadow-xl",
        color || "text-on-surface hover:border-primary/30"
    )}>
        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", color ? "bg-current/10" : "bg-surface-highest group-hover:bg-primary/10 group-hover:text-primary")}>
            <Icon size={24} />
        </div>
        <div>
            <p className="font-bold whitespace-nowrap">{label}</p>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1 group-hover:text-on-surface transition-colors">{sub}</p>
        </div>
    </button>
);
