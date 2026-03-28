import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Mail, 
  Clock, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Send,
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Notification {
  id: string;
  type: 'reminder' | 'system' | 'milestone';
  title: string;
  content: string;
  timestamp: string;
  read: boolean;
  action?: string;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'reminder',
    title: 'Intervention Required: Ebbinghaus Curve',
    content: 'Your recall probability for "Spaced Repetition" has dropped below 60%. Review now to optimize retention.',
    timestamp: '10 minutes ago',
    read: false,
    action: 'Review Now'
  },
  {
    id: '2',
    type: 'system',
    title: 'Cloud Synchronization Successful',
    content: 'All 124 local nodes have been securely synced to the primary cognitive cloud.',
    timestamp: '1 hour ago',
    read: true
  },
  {
    id: '3',
    type: 'milestone',
    title: 'New Achievement: Master Archivist',
    content: 'You have successfully maintained a 30-day recall streak. Level 12 reached!',
    timestamp: '2 hours ago',
    read: true
  },
  {
    id: '4',
    type: 'reminder',
    title: 'Email Dispatch: React Design Patterns',
    content: 'An automated summary was dispatched to chaigowda057@gmail.com.',
    timestamp: '5 hours ago',
    read: true
  }
];

export const NotificationsView: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'system'>('all');
  const [isTesting, setIsTesting] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleTestTrigger = () => {
    setIsTesting(true);
    // Simulate API call to backend
    fetch('http://localhost:3001/api/send-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: "Internal Health Check",
            summary: "This is a simulated pulse notification to verify endpoint connectivity.",
            emailTo: "chaigowda057@gmail.com"
        })
    })
    .then(res => res.json())
    .then(data => {
        const newNotif: Notification = {
            id: Math.random().toString(),
            type: 'system',
            title: 'Test Notification Dispatched',
            content: `Pulse check successful. Response: ${data.message || 'Email Sent'}`,
            timestamp: 'Just now',
            read: false
        };
        setNotifications([newNotif, ...notifications]);
        setIsTesting(false);
        alert("Real Test Email Dispatched to chaigowda057@gmail.com!");
    })
    .catch(err => {
        console.error(err);
        setIsTesting(false);
        alert("Notification system check failed. Is the backend running?");
    });
  };

  const filtered = notifications.filter(n => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'system') return n.type === 'system';
    return true;
  });

  return (
    <div className="space-y-12 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-black tracking-tighter text-on-surface flex items-center gap-6">
            Neural Pulse
            {unreadCount > 0 && (
              <span className="px-4 py-1 bg-primary text-on-primary text-xl rounded-2xl animate-pulse">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-on-surface-variant text-xl leading-relaxed max-w-xl">
            Real-time synchronization logs and cognitive transition alerts.
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleTestTrigger}
            disabled={isTesting}
            className="px-8 py-4 rounded-full bg-surface-high text-on-surface font-black uppercase tracking-widest text-[10px] flex items-center gap-3 hover:bg-primary hover:text-on-primary transition-all shadow-xl shadow-primary/5 active:scale-95 disabled:opacity-50"
          >
            <Zap size={16} className={isTesting ? "animate-spin" : ""} />
            {isTesting ? "Testing Protocol..." : "Sync Health Check"}
          </button>
          <button 
            onClick={markAllAsRead}
            className="px-8 py-4 rounded-full primary-gradient text-on-primary-container font-black uppercase tracking-widest text-[10px] flex items-center gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95"
          >
            <CheckCircle2 size={16} />
            Mark All Read
          </button>
        </div>
      </div>

      <div className="flex items-center gap-8 border-b border-outline-variant/10 pb-4 overflow-x-auto no-scrollbar">
        <TabButton label="All Pulses" active={activeTab === 'all'} onClick={() => setActiveTab('all')} count={notifications.length} />
        <TabButton label="Unread" active={activeTab === 'unread'} onClick={() => setActiveTab('unread')} count={unreadCount} />
        <TabButton label="System" active={activeTab === 'system'} onClick={() => setActiveTab('system')} />
        <div className="ml-auto flex items-center gap-4">
            <Search size={18} className="text-on-surface-variant cursor-pointer hover:text-primary" />
            <Filter size={18} className="text-on-surface-variant cursor-pointer hover:text-primary" />
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((notif) => (
            <motion.div
              key={notif.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "p-8 rounded-[2.5rem] border transition-all duration-300 relative group flex gap-8 items-start",
                notif.read ? "bg-surface-low/50 border-outline-variant/5" : "bg-surface-high border-primary/20 shadow-xl shadow-primary/5"
              )}
            >
              <div className={cn(
                "w-16 h-16 rounded-[1.5rem] flex items-center justify-center shrink-0",
                notif.type === 'reminder' ? "bg-primary/10 text-primary" : 
                notif.type === 'milestone' ? "bg-tertiary/10 text-tertiary" : 
                "bg-on-surface/5 text-on-surface-variant"
              )}>
                {notif.type === 'reminder' ? <Clock size={28} /> : 
                 notif.type === 'milestone' ? <Sparkles size={28} /> : 
                 <Bell size={28} />}
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className={cn("text-xl font-bold tracking-tight", !notif.read && "text-primary")}>{notif.title}</h4>
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{notif.timestamp}</span>
                </div>
                <p className="text-on-surface-variant leading-relaxed">{notif.content}</p>
                {notif.action && (
                    <button className="mt-4 px-6 py-2 bg-primary/10 text-primary font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-primary hover:text-on-primary transition-all">
                        {notif.action}
                    </button>
                )}
              </div>

              <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {!notif.read && (
                    <button className="p-3 bg-primary/10 text-primary rounded-2xl hover:bg-primary hover:text-on-primary transition-all border border-primary/20">
                        <CheckCircle2 size={18} />
                    </button>
                )}
                <button 
                    onClick={() => deleteNotification(notif.id)}
                    className="p-3 bg-red-400/10 text-red-400 rounded-2xl hover:bg-red-400 hover:text-white transition-all border border-red-400/20"
                >
                    <Trash2 size={18} />
                </button>
              </div>

              {!notif.read && (
                <div className="absolute top-8 right-8 w-3 h-3 rounded-full bg-primary" />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filtered.length === 0 && (
          <div className="py-20 text-center space-y-4 bg-surface-low rounded-[3rem] border border-dashed border-outline-variant/20">
            <div className="w-20 h-20 rounded-full bg-surface-highest flex items-center justify-center mx-auto text-on-surface-variant/20">
                <Bell size={40} />
            </div>
            <p className="text-xl font-black text-on-surface-variant tracking-tight italic">Your neural pathways are quiet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TabButton = ({ label, active, onClick, count }: any) => (
  <button 
    onClick={onClick}
    className={cn(
        "pb-4 px-2 relative transition-all group",
        active ? "text-primary font-black" : "text-on-surface-variant hover:text-on-surface"
    )}
  >
    <div className="flex items-center gap-3">
        <span className="text-sm uppercase tracking-[0.2em]">{label}</span>
        {count !== undefined && (
            <span className={cn(
                "w-6 h-6 rounded-full text-[10px] flex items-center justify-center transition-colors",
                active ? "bg-primary text-on-primary" : "bg-surface-highest text-on-surface-variant group-hover:bg-surface-high"
            )}>
                {count}
            </span>
        )}
    </div>
    {active && (
        <motion.div 
            layoutId="activeTabUnderline"
            className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(208,188,255,0.4)]" 
        />
    )}
  </button>
);
