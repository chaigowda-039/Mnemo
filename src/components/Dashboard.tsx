import React from 'react';
import { motion } from 'motion/react';
import { Gauge, ActivityHeatmap } from './Visuals';
import { LessonCard } from './LessonCard';
import { Lesson } from '../types';
import { cn } from '../lib/utils';
import { Verified, Flame, Archive, Brain } from 'lucide-react';

const MOCK_LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'System Architecture',
    subtitle: 'Microservices and Event-Driven Design',
    category: 'Software Engineering',
    strength: 84,
    status: 'active',
    dueTime: 'Due in 4h',
    icon: 'code',
    color: 'primary'
  },
  {
    id: '2',
    title: 'Cognitive Bias',
    subtitle: 'Anchoring and Availability Heuristics',
    category: 'Psychology',
    strength: 62,
    status: 'active',
    dueTime: 'Due in 12h',
    icon: 'psychology',
    color: 'primary'
  }
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <section className="flex flex-col items-center justify-center text-center py-12 relative">
        <Gauge value={84} label="Memory Strength" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h1 className="text-5xl font-black tracking-tighter mb-4">Welcome back, Archivist</h1>
          <p className="text-on-surface-variant text-lg max-w-md mx-auto leading-relaxed">
            Your cognitive resonance is peaking in <span className="text-primary font-bold">Mathematics</span> and <span className="text-primary font-bold">Neural Networks</span> today.
          </p>
        </motion.div>
      </section>

      <ActivityHeatmap />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black tracking-tight">Due Now</h3>
            <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline">View Schedule</button>
          </div>
          <div className="space-y-6">
            {MOCK_LESSONS.map(lesson => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <h3 className="text-2xl font-black tracking-tight">Progress</h3>
          <div className="space-y-4">
            <StatCard label="Lessons Mastered" value="1,284" icon={Verified} color="text-primary" />
            <StatCard label="Current Streak" value="14 Days" icon={Flame} color="text-tertiary" />
            <StatCard label="Knowledge Retained" value="92.4%" icon={Archive} color="text-primary" />
          </div>

          <div className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Brain size={64} className="text-primary" />
            </div>
            <p className="text-sm italic text-on-surface-variant leading-relaxed relative z-10">
              "You're learning 40% faster than last month. Consider increasing the review density for your Language deck."
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">Mnemo AI Insight</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="bg-surface-low border border-outline-variant/5 p-6 rounded-2xl flex items-center justify-between group hover:bg-surface-high transition-colors">
    <div>
      <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">{label}</p>
      <h4 className="text-3xl font-black text-on-surface">{value}</h4>
    </div>
    <div className={cn("w-12 h-12 rounded-full bg-current/10 flex items-center justify-center", color)}>
      <Icon size={24} />
    </div>
  </div>
);


