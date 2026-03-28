import React from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Brain, 
  Database, 
  Brush, 
  Languages, 
  Clock, 
  MoreHorizontal,
  AlertCircle,
  CheckCircle2,
  Edit2,
  Trash2,
  Bell,
  Archive,
  Star
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Lesson } from '../types';

interface LessonCardProps {
  lesson: Lesson;
  onClick?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onSetReminder?: () => void;
  onArchive?: () => void;
  onReview?: () => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onClick, onEdit, onDelete, onSetReminder, onArchive, onReview }) => {
  const [showMenu, setShowMenu] = React.useState(false);
  
  const Icon = {
    code: Code,
    psychology: Brain,
    database: Database,
    brush: Brush,
    language: Languages,
  }[lesson.icon] || Brain;

  const statusConfig = {
    active: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'n8n Active', pulse: true },
    offline: { color: 'text-on-surface-variant/40', bg: 'bg-white/5', label: 'Offline', pulse: false },
    overdue: { color: 'text-error', bg: 'bg-error/10', label: 'Overdue', pulse: false },
    mastered: { color: 'text-tertiary', bg: 'bg-tertiary/10', label: 'Mastered', pulse: false },
  }[lesson.status];

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group p-8 rounded-2xl bg-surface-high border border-outline-variant/10 hover:bg-surface-highest transition-all duration-300 flex flex-col justify-between min-h-[280px] cursor-pointer"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-3.5 rounded-xl bg-primary/10 text-primary">
          <Icon size={24} />
        </div>
        <div className={cn("flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase", statusConfig.bg, statusConfig.color)}>
          {statusConfig.pulse && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
          {statusConfig.label}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors leading-tight">
          {lesson.title}
        </h3>
        <p className="text-sm text-on-surface-variant mt-2 italic opacity-70">
          {lesson.subtitle}
        </p>
        
        {lesson.reviewText && (
          <div className="mt-3 p-3 rounded-xl bg-primary/5 border border-primary/20 flex gap-2">
             <Star size={14} className="text-primary shrink-0 mt-0.5" />
             <p className="text-xs text-on-surface line-clamp-2 italic">"{lesson.reviewText}"</p>
          </div>
        )}
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black tracking-[0.1em] text-tertiary uppercase">
            <span>Memory Strength</span>
            <span>{lesson.strength}%</span>
          </div>
          <div className="h-1.5 w-full bg-surface-low rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${lesson.strength}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-tertiary memory-glow rounded-full"
            />
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-outline-variant/5">
          <div className={cn(
            "flex items-center gap-2 text-xs font-bold uppercase tracking-widest",
            lesson.status === 'overdue' ? "text-error" : "text-on-surface-variant"
          )}>
            {lesson.status === 'overdue' ? <AlertCircle size={14} /> : <Clock size={14} />}
            {lesson.dueTime || (lesson.status === 'mastered' ? 'Achieved' : 'Scheduled')}
          </div>
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
            >
              <MoreHorizontal size={20} />
            </button>
            {showMenu && (
              <div className="absolute right-0 bottom-full mb-2 w-48 bg-surface-highest border border-outline-variant/20 rounded-xl shadow-2xl py-2 z-20">
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); onEdit?.(); }}
                  className="w-full px-4 py-2 text-left text-sm text-on-surface hover:bg-surface-high flex items-center gap-2"
                >
                  <Edit2 size={16} /> Edit Summary
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); onSetReminder?.(); }}
                  className="w-full px-4 py-2 text-left text-sm text-on-surface hover:bg-surface-high flex items-center gap-2"
                >
                  <Bell size={16} /> Send Email Reminder
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); onReview?.(); }}
                  className="w-full px-4 py-2 text-left text-sm text-on-surface hover:bg-surface-high flex items-center gap-2"
                >
                  <Star size={16} /> Review Lesson
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); onArchive?.(); }}
                  className="w-full px-4 py-2 text-left text-sm text-on-surface hover:bg-surface-high flex items-center gap-2"
                >
                  <Archive size={16} /> {lesson.isArchived ? "Unarchive Lesson" : "Archive Lesson"}
                </button>
                <div className="h-px bg-outline-variant/10 my-1"></div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); onDelete?.(); }}
                  className="w-full px-4 py-2 text-left text-sm text-error hover:bg-error/10 flex items-center gap-2 font-bold"
                >
                  <Trash2 size={16} /> Delete Lesson
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
