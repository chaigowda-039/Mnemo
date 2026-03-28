import React from 'react';
import { 
  LayoutDashboard, 
  Library, 
  History, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LogOut,
  Plus,
  Search,
  Bell
} from 'lucide-react';
import { cn } from '../lib/utils';
import { View } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const { user, logout } = useAuth();
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'timeline', label: 'Timeline', icon: History },
    { id: 'insights', label: 'Insights', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen w-72 bg-surface border-r border-outline-variant/10 p-6 fixed left-0 top-0 z-50">
      <div className="mb-10 px-2">
        <h2 className="text-2xl font-black tracking-tighter text-on-surface">Mnemo</h2>
        <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-[0.2em] font-bold mt-1">Cognitive Sanctuary</p>
      </div>

      <button 
        onClick={() => onViewChange('library')}
        className="w-full py-3.5 rounded-2xl primary-gradient text-on-primary-container font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/10 hover:opacity-90 transition-all active:scale-95 mb-8"
      >
        <Plus size={18} />
        Add New Lesson
      </button>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group",
              currentView === item.id 
                ? "bg-surface-high text-primary font-bold border-r-2 border-primary" 
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-low"
            )}
          >
            <item.icon size={20} className={cn(currentView === item.id ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface")} />
            <span className="text-sm uppercase tracking-widest font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant/10 space-y-1">
        <button 
            onClick={() => onViewChange('support')}
            className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-colors",
                currentView === 'support' ? "bg-surface-high text-primary" : "text-on-surface-variant hover:text-on-surface"
            )}
        >
          <HelpCircle size={20} />
          <span className="text-sm uppercase tracking-widest font-medium">Support</span>
        </button>
        <button 
            onClick={logout}
            className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-500 hover:bg-red-400/5 transition-colors rounded-xl"
        >
          <LogOut size={20} />
          <span className="text-sm uppercase tracking-widest font-medium">Sign Out</span>
        </button>
        
        <button 
          onClick={() => onViewChange('settings')}
          className={cn(
            "mt-6 p-4 bg-surface-low rounded-2xl flex items-center gap-3 w-full hover:bg-surface-high transition-all active:scale-95 group/profile border border-transparent",
            currentView === 'settings' && "border-primary/20 bg-surface-high shadow-lg"
          )}
        >
          <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden shadow-lg group-hover/profile:scale-110 transition-transform">
            <img src={user?.avatar || "https://picsum.photos/seed/alex/100/100"} alt="AC" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden text-left">
            <p className="text-sm font-bold text-on-surface leading-tight truncate group-hover/profile:text-primary transition-colors">{user?.name || "Alex Chen"}</p>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-black truncate">{user?.role || "Pro Learner"}</p>
          </div>
        </button>
      </div>
    </aside>
  );
};

interface TopBarProps {
  onViewChange: (view: View) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onViewChange }) => {
  const { user } = useAuth();
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 h-20 bg-surface/60 backdrop-blur-xl z-40 flex items-center justify-between px-8">
      <div className="flex items-center gap-8">
        <div className="relative group hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            type="text" 
            placeholder="Search knowledge..." 
            className="bg-surface-low border-none rounded-full py-2.5 pl-12 pr-6 text-sm w-72 focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-outline/50"
          />
        </div>
        </div>

      <div className="flex items-center gap-4">
        <button className="px-5 py-2 rounded-full border border-outline-variant/20 text-primary text-xs font-bold hover:bg-primary/10 transition-colors uppercase tracking-widest">
          Demo Mode
        </button>
        <button 
          onClick={() => onViewChange('notifications')}
          className="p-2 text-on-surface-variant hover:text-primary transition-colors"
        >
          <Bell size={20} />
        </button>
        <div className="w-9 h-9 rounded-full overflow-hidden border border-outline-variant/20 shadow-sm">
          <img 
            src={user?.avatar || "https://picsum.photos/seed/alex/100/100"} 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};
