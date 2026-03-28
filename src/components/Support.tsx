import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  MessageSquare, 
  BookOpen, 
  Mail, 
  ChevronDown, 
  Send, 
  Library,
  Zap,
  Cpu,
  ShieldAlert
} from 'lucide-react';
import { cn } from '../lib/utils';

export const SupportView: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does the Ebbinghaus Decy tracking work?",
      a: "Our neural engine monitors your study sessions and PDF annotations. It calculates your 'Stability Score' using the SuperMemo-2 algorithm, predicting exactly when your recall will drop below 80% and triggering a Pulse Reminder."
    },
    {
      q: "Can I sync multiple Gmail accounts for reminders?",
      a: "Currently, we support one active 'Health Delivery Node' at a time. You can calibrate this node in your Settings panel to any email address."
    },
    {
      q: "Is my knowledge base encrypted?",
      a: "Yes. All lesson summaries and personal insights are encrypted with AES-256 before being stored in your local session. Cloud synchronization is end-to-end encrypted."
    },
    {
        q: "How do I upload a multi-page PDF?",
        a: "Simply drag and drop the PDF into the 'Add New Lesson' module. Our AI will automatically summarize the key chapters and generate active recall questions."
    }
  ];

  return (
    <div className="space-y-16 animate-in fade-in duration-700 max-w-5xl mx-auto pb-20">
      <div className="space-y-4">
        <h1 className="text-6xl font-black tracking-tighter text-on-surface">Neural Support</h1>
        <p className="text-on-surface-variant text-xl leading-relaxed max-w-2xl">
          Calibrate your experience or consult the master archive for cognitive troubleshooting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Quick Links */}
        <div className="lg:col-span-4 space-y-6">
          <SupportCard icon={BookOpen} label="Cognitive Documentation" sub="Explore deep system manuals" color="text-primary bg-primary/10" />
          <SupportCard icon={MessageSquare} label="Direct Neural Link" sub="Chat with a research archivist" color="text-tertiary bg-tertiary/10" />
          <SupportCard icon={ShieldAlert} label="System Status" sub="Current backend latency: 24ms" color="text-emerald-500 bg-emerald-500/10" />
          
          <div className="p-10 bg-surface-low rounded-[3rem] border border-outline-variant/10 space-y-8 mt-12">
            <div className="flex items-center gap-4 text-primary">
                <Mail size={24} />
                <h4 className="text-xl font-bold tracking-tight">Direct Dispatch</h4>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">Need urgent recalibration? Send a priority pulse to our engineering team.</p>
            <div className="space-y-4">
                <input 
                    type="text" 
                    placeholder="Subject Protocol"
                    className="w-full bg-surface-high border border-outline-variant/10 rounded-2xl py-4 px-6 text-sm focus:ring-1 focus:ring-primary/40 outline-none"
                />
                <textarea 
                    placeholder="Describe the neural anomaly..."
                    rows={4}
                    className="w-full bg-surface-high border border-outline-variant/10 rounded-2xl py-4 px-6 text-sm focus:ring-1 focus:ring-primary/40 outline-none resize-none"
                />
                <button className="w-full py-4 primary-gradient text-on-primary-container font-black uppercase tracking-widest text-[10px] rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95">
                    Dispatch Pulse
                </button>
            </div>
          </div>
        </div>

        {/* Right Column: FAQ */}
        <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-6 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-high flex items-center justify-center text-primary shadow-lg">
                    <HelpCircle size={28} />
                </div>
                <h3 className="text-3xl font-black tracking-tight border-b-2 border-primary/20 pb-2">Knowledge Pulse FAQ</h3>
            </div>

            <div className="space-y-4">
                {faqs.map((faq, idx) => (
                    <motion.div 
                        key={idx}
                        className={cn(
                            "rounded-[2rem] border transition-all duration-300 overflow-hidden",
                            activeFaq === idx ? "bg-surface-high border-primary/20 shadow-2xl" : "bg-surface-low border-outline-variant/5 hover:border-primary/20"
                        )}
                    >
                        <button 
                            onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                            className="w-full p-8 flex items-center justify-between text-left"
                        >
                            <span className={cn("text-lg font-bold tracking-tight", activeFaq === idx ? "text-primary" : "text-on-surface")}>{faq.q}</span>
                            <ChevronDown className={cn("transition-transform duration-300", activeFaq === idx ? "rotate-180 text-primary" : "text-on-surface-variant")} />
                        </button>
                        <AnimatePresence>
                            {activeFaq === idx && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="px-8 pb-8 text-on-surface-variant leading-relaxed text-sm italic border-t border-outline-variant/10 pt-4">
                                        {faq.a}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 p-10 bg-primary/5 rounded-[3rem] border border-primary/10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-20 h-20 rounded-3xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-lg">
                    <Zap size={40} />
                </div>
                <div className="space-y-2 text-center md:text-left">
                    <h4 className="text-2xl font-black tracking-tight text-primary">Pro Neural Priority</h4>
                    <p className="text-on-surface-variant text-sm">As a Pro Learner, you have access to Tier-1 cognitive assistance. Our response time is typically under 4 cycles.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const SupportCard = ({ icon: Icon, label, sub, color }: any) => (
  <button className="w-full p-8 rounded-[2.5rem] bg-surface-low border border-outline-variant/5 flex items-center gap-6 group hover:border-primary/20 transition-all text-left">
    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", color)}>
        <Icon size={28} />
    </div>
    <div className="space-y-1">
        <h4 className="font-bold tracking-tight text-on-surface group-hover:text-primary transition-colors">{label}</h4>
        <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-black">{sub}</p>
    </div>
  </button>
);
