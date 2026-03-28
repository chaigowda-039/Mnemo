import React from 'react';
import { motion } from 'motion/react';

interface GaugeProps {
  value: number;
  label: string;
  size?: number;
}

export const Gauge: React.FC<GaugeProps> = ({ value, label, size = 256 }) => {
  const radius = (size / 2) - 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle 
          className="text-surface-high" 
          cx={size / 2} 
          cy={size / 2} 
          fill="none" 
          r={radius} 
          stroke="currentColor" 
          strokeWidth="8" 
        />
        <motion.circle 
          className="text-primary" 
          cx={size / 2} 
          cy={size / 2} 
          fill="none" 
          r={radius} 
          stroke="currentColor" 
          strokeWidth="8" 
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col items-center z-10">
        <span className="text-6xl font-black tracking-tighter text-on-surface">
          {value}<span className="text-2xl text-primary">%</span>
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/60 mt-2">
          {label}
        </span>
      </div>
    </div>
  );
};

export const ActivityHeatmap: React.FC = () => {
  // Generate mock data for 30 days
  const cells = Array.from({ length: 30 }, (_, i) => {
    const intensity = Math.random();
    if (intensity < 0.2) return 'bg-surface-high';
    if (intensity < 0.5) return 'bg-primary/20';
    if (intensity < 0.8) return 'bg-primary/60';
    return 'bg-primary shadow-[0_0_8px_rgba(208,188,255,0.4)]';
  });

  return (
    <div className="bg-surface-low rounded-2xl p-8 border border-outline-variant/5">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h3 className="text-lg font-bold tracking-tight">Activity Pulse</h3>
          <p className="text-sm text-on-surface-variant">Last 30 days of cognitive engagement</p>
        </div>
        <div className="flex gap-2 items-center text-[10px] text-on-surface-variant font-black uppercase tracking-widest">
          <span>Less</span>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-[2px] bg-surface-high"></div>
            <div className="w-3 h-3 rounded-[2px] bg-primary/20"></div>
            <div className="w-3 h-3 rounded-[2px] bg-primary/60"></div>
            <div className="w-3 h-3 rounded-[2px] bg-primary"></div>
          </div>
          <span>More</span>
        </div>
      </div>
      <div className="grid grid-cols-10 sm:grid-cols-15 md:grid-cols-30 gap-2">
        {cells.map((color, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.01 }}
            className={`aspect-square rounded-[2px] ${color}`}
          />
        ))}
      </div>
    </div>
  );
};
