import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Sparkles, Flame, Award, Eye, Brain, ArrowRight, Zap, Target } from 'lucide-react';
import { cn } from '../lib/utils';

type CategoryInfo = {
  name: string;
  data: { day: string; predicted: number; actual: number }[];
  aiAdvice: string;
  aiAction: string;
  aiReviewContent: string;
  score: number;
  color: string;
};

const CATEGORIES: Record<string, CategoryInfo> = {
  All: {
    name: 'All Knowledge Base',
    score: 84,
    color: 'bg-primary',
    data: [
      { day: 'DAY 1', predicted: 100, actual: 100 },
      { day: 'DAY 7', predicted: 85, actual: 92 },
      { day: 'DAY 14', predicted: 70, actual: 88 },
      { day: 'DAY 30', predicted: 50, actual: 85 },
      { day: 'DAY 60', predicted: 40, actual: 82 },
      { day: 'NOW', predicted: 35, actual: 89 },
    ],
    aiAdvice: "Your recall probability for the global cluster has dropped below 85%. A quick overarching review tonight will extend the average interval by 22 days.",
    aiAction: "Schedule Global Review",
    aiReviewContent: "### Global Synthesis Review Plan\n\nYour general neural linkages are solid but showing early signs of decay across multiple domains.\n\n**Action Items:**\n1. Consolidate your notes on Software Architecture.\n2. Review the core tenets of Deontological Ethics.\n3. Complete 3 spaced-repetition cycles of Calculus formulas.\n\n*Estimated Time to Mastery: 45 minutes.*"
  },
  Development: {
    name: 'Development',
    score: 92,
    color: 'bg-emerald-500',
    data: [
      { day: 'DAY 1', predicted: 100, actual: 100 },
      { day: 'DAY 7', predicted: 90, actual: 95 },
      { day: 'DAY 14', predicted: 80, actual: 91 },
      { day: 'DAY 30', predicted: 60, actual: 88 },
      { day: 'DAY 60', predicted: 55, actual: 85 },
      { day: 'NOW', predicted: 50, actual: 93 },
    ],
    aiAdvice: "Development concepts are incredibly well retained. You are safely over the 90% threshold. Focus shifted to applying these paradigms in projects.",
    aiAction: "View Dev Projects",
    aiReviewContent: "### Development Concepts Status\n\nOutstanding retention metrics! Neural pathways for 'React Hooks' and 'System Design' are deeply ingrained.\n\n**Next Steps:**\n1. Transition from passive review to active project building.\n2. Implement a custom caching hook from memory.\n3. Explore advanced WebGL rendering techniques.\n\n*Retention Status: Mastery Achieved.*"
  },
  Ethics: {
    name: 'Ethics',
    score: 85,
    color: 'bg-blue-400',
    data: [
      { day: 'DAY 1', predicted: 100, actual: 100 },
      { day: 'DAY 7', predicted: 80, actual: 85 },
      { day: 'DAY 14', predicted: 65, actual: 75 },
      { day: 'DAY 30', predicted: 45, actual: 60 },
      { day: 'DAY 60', predicted: 35, actual: 55 },
      { day: 'NOW', predicted: 25, actual: 82 },
    ],
    aiAdvice: "Ethical frameworks are slipping from active recall. Prioritize reviewing 'Utilitarian vs Deontological' contexts before tomorrow morning.",
    aiAction: "Targeted Ethics Session",
    aiReviewContent: "### Ethics Framework Rescue\n\nMild cognitive decay detected in moral philosophy clusters.\n\n**Priority Targets:**\n1. Differentiate between Act and Rule Utilitarianism.\n2. Recall Kant's Categorical Imperative.\n3. Evaluate the Trolley Problem variations.\n\n*Emergency Review Required within 12 hours.*"
  },
  Mathematics: {
    name: 'Mathematics',
    score: 78,
    color: 'bg-tertiary',
    data: [
      { day: 'DAY 1', predicted: 100, actual: 100 },
      { day: 'DAY 7', predicted: 75, actual: 78 },
      { day: 'DAY 14', predicted: 50, actual: 62 },
      { day: 'DAY 30', predicted: 30, actual: 45 },
      { day: 'DAY 60', predicted: 20, actual: 40 },
      { day: 'NOW', predicted: 15, actual: 75 },
    ],
    aiAdvice: "Math equations require immediate intervention. The 'Differential Equations' node is critically endangered. Review immediately to rescue it.",
    aiAction: "Emergency Math Review",
    aiReviewContent: "### CRITICAL: Mathematics Rescue Plan\n\nSevere neural pathway degradation in advanced calculus nodes. Immediate intervention is strictly required to prevent total forgetting.\n\n**Emergency Protocol:**\n1. Re-derive the formula for First-Order Linear Differential Equations.\n2. Solve 3 practice problems regarding separation of variables.\n3. Visualize the phase plane logic for stability.\n\n*Time Sensitivity: CRITICAL (Do it now).*"
  }
};

export const InsightsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAIReview, setShowAIReview] = useState(false);
  
  const currentData = CATEGORIES[selectedCategory];

  const handleExport = () => {
    const blob = new Blob([currentData.aiReviewContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI_Review_${selectedCategory.replace(' ', '_')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="space-y-4">
        <h1 className="text-5xl font-black tracking-tighter text-on-surface">Cognitive Insights</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
          Visualizing your neural pathways and memory retention patterns across <span className="text-primary font-bold">1,240</span> stored concepts.
        </p>
      </div>

      <section className="bg-surface-low rounded-3xl p-10 border border-outline-variant/5">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles size={20} />
            </div>
            <h3 className="text-xl font-black tracking-tight">Memory Engagement</h3>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
            <span>Less</span>
            <div className="flex gap-1.5">
              {[0.1, 0.3, 0.6, 0.8, 1].map((o, i) => (
                <div key={i} className="w-3.5 h-3.5 rounded-sm bg-primary" style={{ opacity: o }} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
        <div className="grid grid-cols-12 sm:grid-cols-26 md:grid-cols-52 gap-1.5 h-32">
          {Array.from({ length: 156 }).map((_, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-sm bg-primary cursor-pointer hover:scale-110 transition-transform hover:shadow-[0_0_10px_rgba(208,188,255,0.8)]" 
              style={{ opacity: Math.random() > 0.7 ? Math.random() : 0.05 }} 
              title={`Engagement node ${i}`}
            />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 bg-surface-low rounded-3xl p-10 border border-outline-variant/5 transition-all duration-500">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                Retention Curve 
                {selectedCategory !== 'All' && <span className={`text-sm px-3 py-1 rounded-full ${currentData.color}/20 text-on-surface ml-2`}>{selectedCategory} Only</span>}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">Knowledge decay: Predicted vs. Actual Performance</p>
            </div>
            <div className="flex gap-6">
              <LegendItem label="Predicted Base" dashed />
              <LegendItem label="Actual Recall" color={currentData.color} />
            </div>
          </div>
          <div className="h-80 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={currentData.data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(73, 68, 84, 0.1)" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#958ea0', fontSize: 10, fontWeight: 700 }} 
                  dy={10}
                />
                <YAxis hide domain={[0, 110]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1b1b', border: '1px solid rgba(73, 68, 84, 0.2)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="rgba(208, 188, 255, 0.2)" 
                  strokeWidth={2} 
                  strokeDasharray="8 4" 
                  dot={false} 
                  animationDuration={1500}
                />
                <Area type="monotone" dataKey="actual" fill="url(#colorUv)" stroke="none" />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke={selectedCategory === 'All' ? '#d0bcff' : selectedCategory === 'Mathematics' ? '#f4b8e4' : '#fff'} 
                  strokeWidth={4} 
                  dot={{ fill: '#000', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 8, strokeWidth: 0 }}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 glass-panel rounded-3xl p-10 border border-primary/20 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div 
               key={selectedCategory}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.3 }}
               className="relative z-10 h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 text-tertiary mb-8">
                  <Brain size={20} className="fill-current animate-pulse" />
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase">AI Optimization</span>
                </div>
                <h3 className="text-3xl font-black tracking-tighter leading-tight mb-6">
                  {selectedCategory === 'All' ? "Global Synthesis required." : `${selectedCategory} AI Action required.`}
                </h3>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                  {currentData.aiAdvice}
                </p>
              </div>
              
              <button 
                onClick={() => setShowAIReview(true)}
                className="w-full primary-gradient text-on-primary-container font-black py-4 rounded-full hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
              >
                <Zap size={18} />
                {currentData.aiAction}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <section className="col-span-12 lg:col-span-7 bg-surface-low rounded-3xl p-10 border border-outline-variant/5">
          <div className="flex justify-between items-center mb-12">
             <h3 className="text-2xl font-black tracking-tight flex items-center gap-2"><Target size={24} className="text-primary"/> Cognitive Composition</h3>
             {selectedCategory !== 'All' && (
                <button onClick={() => setSelectedCategory('All')} className="text-xs font-bold uppercase tracking-widest text-on-surface-variant border border-outline-variant/20 px-4 py-2 rounded-lg hover:text-primary transition-colors">
                  Reset to All
                </button>
             )}
          </div>
          <div className="space-y-10">
            {['Development', 'Ethics', 'Mathematics'].map(cat => (
               <div 
                 key={cat} 
                 onClick={() => setSelectedCategory(cat)}
                 className={`cursor-pointer group p-4 -m-4 rounded-2xl transition-colors ${selectedCategory === cat ? 'bg-surface-high border border-outline-variant/10' : 'hover:bg-surface-high/50'}`}
               >
                 <ProgressRow 
                   label={cat} 
                   value={CATEGORIES[cat].score} 
                   color={CATEGORIES[cat].color} 
                   active={selectedCategory === cat}
                 />
               </div>
            ))}
          </div>
        </section>

        <section className="col-span-12 lg:col-span-5 bg-surface-low rounded-3xl p-10 border border-outline-variant/5">
          <h3 className="text-2xl font-black tracking-tight mb-10 flex items-center gap-2"><Award size={24} className="text-tertiary"/> Milestones & Mastery</h3>
          <div className="grid grid-cols-2 gap-6">
            <BadgeCard icon={Flame} value="42" label="Day Streak" color="text-primary" />
            <BadgeCard icon={Award} value="Lvl 12" label="Archivist" color="text-tertiary" />
            <BadgeCard icon={Eye} value="1.2k" label="Observations" color="text-primary" />
            <BadgeCard icon={Brain} value={`${currentData.score}%`} label={`${selectedCategory} Recall`} color={selectedCategory === 'All' ? 'text-primary' : currentData.color.replace('bg-', 'text-')} highlight={selectedCategory !== 'All'} />
          </div>
        </section>
      </div>

      <AnimatePresence>
        {showAIReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-surface text-on-surface p-8 rounded-[2.5rem] max-w-2xl w-full border border-primary/30 shadow-[0_0_50px_rgba(208,188,255,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Brain size={120} />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 text-primary mb-6">
                  <Sparkles size={24} className="fill-current animate-pulse" />
                  <span className="text-sm font-black tracking-[0.2em] uppercase">AI Action Plan Generated</span>
                </div>
                
                <h2 className="text-3xl font-black mb-6">{selectedCategory} Optimization Review</h2>
                
                <div className="bg-surface-high p-6 rounded-2xl whitespace-pre-line text-on-surface-variant leading-relaxed text-sm mb-8 border border-outline-variant/10">
                  {currentData.aiReviewContent}
                </div>
                
                <div className="flex gap-4">
                  <button 
                    onClick={handleExport}
                    className="flex-1 px-6 py-4 bg-primary text-on-primary-container rounded-full font-black tracking-widest uppercase text-xs hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                  >
                    Export as .MD File
                  </button>
                  <button 
                    onClick={() => setShowAIReview(false)}
                    className="flex-1 px-6 py-4 bg-surface-high hover:bg-surface-highest text-on-surface-variant hover:text-on-surface rounded-full font-black tracking-widest uppercase text-xs transition-colors border border-outline-variant/20"
                  >
                    Close Review
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LegendItem = ({ label, dashed, color }: any) => (
  <div className="flex items-center gap-3">
    <div className={cn("w-4 h-1 rounded-full", dashed ? "bg-primary/20 border-t border-dashed border-primary/40" : color || "bg-primary")} />
    <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant">{label}</span>
  </div>
);

const ProgressRow = ({ label, value, color = "bg-primary", active }: any) => (
  <div className="space-y-3">
    <div className="flex justify-between items-end">
      <span className={cn("text-sm font-bold uppercase tracking-widest transition-colors", active ? "text-primary" : "text-on-surface group-hover:text-primary/70")}>
        {label} 
        {active && <span className="ml-2 text-[10px] bg-primary/20 px-2 py-1 rounded-full text-on-surface align-middle">SELECTED</span>}
      </span>
      <span className={cn("text-2xl font-black transition-colors", active ? "text-on-surface" : color.replace('bg-', 'text-'))}>{value}%</span>
    </div>
    <div className="w-full h-2 bg-surface-highest rounded-full overflow-hidden shadow-inner flex">
      <motion.div 
        key={value}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className={cn("h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.1)]", color)} 
      />
    </div>
  </div>
);

const BadgeCard = ({ icon: Icon, value, label, color, highlight }: any) => (
  <div className={cn(
    "bg-surface-high rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 border transition-all cursor-default group",
    highlight ? `border-${color.split('-')[1]}/40 shadow-[0_0_15px_rgba(255,255,255,0.05)] bg-surface-highest` : "border-outline-variant/10 hover:border-primary/20 hover:scale-[1.03]"
  )}>
    <div className={cn("w-14 h-14 rounded-full bg-current/10 flex items-center justify-center mb-2", color, highlight && "scale-110")}>
      <Icon size={28} className={cn("transition-transform", !highlight && "group-hover:scale-110 group-hover:rotate-12")} />
    </div>
    <span className="text-3xl font-black tracking-tighter">{value}</span>
    <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant">{label}</span>
  </div>
);
