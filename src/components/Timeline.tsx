import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Zap, Target, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const TimelineView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const fullDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayIndex = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  // Generate some mock interventions based on the current month to show data
  const interventions = Array.from({ length: daysInMonth }, (_, i) => {
    // arbitrary pseudo-random activity
    const activityLevel = Math.floor(Math.abs(Math.sin((i + currentDate.getMonth()) * 1.5)) * 4); 
    return activityLevel;
  });

  const getDayColor = (level: number) => {
    switch(level) {
      case 0: return 'bg-surface-high border-outline-variant/5';
      case 1: return 'bg-primary/20 border-primary/20';
      case 2: return 'bg-primary/50 border-primary/40';
      case 3: return 'bg-primary border-primary shadow-[0_0_15px_rgba(208,188,255,0.4)]';
      default: return 'bg-surface-high border-outline-variant/5';
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="max-w-4xl space-y-4">
        <span className="text-xs font-black tracking-[0.3em] text-primary uppercase block mb-4">Memory Architecture</span>
        <h1 className="text-7xl font-black text-on-surface tracking-tighter leading-[0.9]">Your Forgetting Curve.</h1>
        <p className="text-on-surface-variant text-xl max-w-2xl leading-relaxed mt-8">
          Visualizing the entropy of information. Every node is a scheduled intervention designed to reset your recall probability back to 100%.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-10 py-8 border-y border-outline-variant/10">
        <LegendItem color="bg-primary shadow-[0_0_10px_rgba(208,188,255,0.4)]" label="High Intensity" active />
        <LegendItem color="bg-primary/50" label="Moderate Review" />
        <LegendItem color="bg-primary/20" label="Light Recaps" />
        <LegendItem color="bg-surface-high" label="Rest Day" />
        <div className="ml-auto flex gap-4">
          <div className="px-5 py-2 bg-surface-high rounded-full border border-outline-variant/10 flex items-center gap-2">
            <Zap size={14} className="text-primary" />
            <span className="text-xs font-black text-on-surface uppercase tracking-widest">Active Streak: 14 Days</span>
          </div>
        </div>
      </div>

      <section className="bg-surface-low rounded-[2.5rem] p-10 border border-outline-variant/5 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <Target size={28} className="text-primary" />
              Scheduled Interventions Map
            </h3>
            <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mt-3">
              Review Load for {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </p>
          </div>
          <div className="flex items-center gap-4 bg-surface-high p-2 rounded-2xl border border-outline-variant/10">
            <NavBtn icon={ChevronLeft} onClick={prevMonth} />
            <span className="w-32 text-center text-sm font-black tracking-widest text-on-surface">
              {monthNames[currentDate.getMonth()].substring(0, 3)} {currentDate.getFullYear()}
            </span>
            <NavBtn icon={ChevronRight} onClick={nextMonth} />
          </div>
        </div>

        <div className="w-full relative mt-8">
          <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4">
            {shortDays.map(day => (
              <div key={day} className="text-center text-[10px] font-black tracking-widest text-on-surface-variant uppercase">
                {day}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={currentDate.toISOString()}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-7 gap-2 md:gap-4"
            >
              {Array.from({ length: firstDayIndex }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square rounded-2xl bg-surface-high/30 border border-transparent" />
              ))}
              
              {interventions.map((level, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.05, y: -4 }}
                  className={cn(
                    "aspect-square rounded-2xl border flex flex-col items-center justify-center cursor-pointer transition-colors relative group",
                    getDayColor(level)
                  )}
                >
                  <span className={cn(
                    "text-lg md:text-2xl font-black transition-colors opacity-90",
                    level >= 2 ? "text-on-primary-container" : "text-on-surface-variant group-hover:text-primary"
                  )}>
                    {i + 1}
                  </span>
                  {level > 0 && (
                     <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
                        {Array.from({ length: level }).map((_, idx) => (
                          <div key={idx} className={cn("w-1.5 h-1.5 rounded-full", level >= 2 ? "bg-white/80" : "bg-primary")} />
                        ))}
                     </div>
                  )}
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 w-48 text-center p-3 rounded-xl bg-surface-highest border border-outline-variant/10 shadow-2xl">
                    <p className="text-xs font-black text-on-surface">
                      {fullDays[(firstDayIndex + i) % 7]}, {monthNames[currentDate.getMonth()]} {i + 1}, {currentDate.getFullYear()}
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-primary font-bold mt-1">
                      {level === 0 ? "No Interventions" : `${level * 3} Interventions`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <InsightCard 
          label="Retention Rate" 
          value="89.4%" 
          trend="+12%" 
          description="Your memory strength is 12% higher than the average cognitive baseline." 
        />
        <InsightCard 
          label="Knowledge Velocity" 
          value="42" 
          unit="units/day"
          isGraph
        />
        <div className="p-1 bg-gradient-to-br from-outline-variant/30 to-transparent rounded-[2.5rem]">
          <div className="bg-surface-high h-full w-full rounded-[2.4rem] p-10 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-black tracking-widest text-tertiary uppercase">Next Critical</span>
              <h4 className="text-2xl font-black mt-3 leading-tight flex items-center gap-2">
                Neural Plasticity <ArrowUpRight className="text-primary"/>
              </h4>
              <p className="text-xs text-on-surface-variant mt-3 uppercase tracking-widest font-bold">Due in 45 minutes</p>
            </div>
            <button className="w-full py-4 bg-tertiary/20 hover:bg-tertiary text-tertiary hover:text-on-primary-container transition-all rounded-2xl text-[10px] font-black tracking-[0.2em] uppercase mt-8 border border-tertiary/30">
              Begin Intervension
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ color, label, active }: any) => (
  <div className="flex items-center gap-3">
    <div className={cn("w-4 h-4 rounded-[4px] border border-outline-variant/10", color)} />
    <span className={cn("text-[10px] font-black uppercase tracking-widest", active ? "text-on-surface" : "text-on-surface-variant")}>
      {label}
    </span>
  </div>
);

const NavBtn = ({ icon: Icon, onClick }: any) => (
  <button onClick={onClick} className="p-3 rounded-xl hover:bg-surface-highest text-on-surface-variant hover:text-primary transition-colors">
    <Icon size={20} />
  </button>
);

const InsightCard = ({ label, value, trend, description, unit, isGraph }: any) => (
  <div className="p-10 bg-surface-high rounded-[2.5rem] border border-outline-variant/10 flex flex-col justify-between">
    <div className="flex justify-between items-start mb-10">
      <div>
        <span className="text-[10px] font-black tracking-widest text-primary/60 uppercase">{label}</span>
        <h4 className="text-4xl font-black mt-3">{value} {unit && <span className="text-sm font-normal text-on-surface-variant">{unit}</span>}</h4>
      </div>
      {trend && <span className="text-xs font-black text-tertiary uppercase tracking-widest bg-tertiary/10 px-2 py-1 rounded-lg">{trend} ↑</span>}
    </div>
    
    {isGraph ? (
      <div className="flex gap-1.5 items-end h-20">
        {[20, 45, 30, 80, 60, 50, 100].map((h, i) => (
          <div key={i} className="flex-1 bg-primary/40 hover:bg-primary transition-colors rounded-sm cursor-pointer" style={{ height: `${h}%`, opacity: 0.5 + (i * 0.08) }} />
        ))}
      </div>
    ) : (
      <>
        <div className="w-full h-2 bg-surface-low rounded-full overflow-hidden mb-6">
          <div className="h-full w-[89%] bg-primary shadow-[0_0_8px_rgba(208,188,255,0.4)]" />
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed font-medium">{description}</p>
      </>
    )}
  </div>
);
