import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LessonCard } from './LessonCard';
import { Lesson } from '../types';
import { cn } from '../lib/utils';
import { PlusCircle, Search, Filter, BookOpen, Clock, FileText, CheckSquare, Bell, Star } from 'lucide-react';

const INITIAL_LIBRARY: Lesson[] = [
  {
    id: '1',
    title: 'React Design Patterns',
    subtitle: 'Advanced composition & hooks',
    category: 'Software Engineering',
    strength: 84,
    status: 'active',
    dueTime: 'Due in 4h',
    icon: 'code',
    color: 'primary',
    summary: 'React uses hooks and component composition to create reusable UI patterns.',
  },
  {
    id: '2',
    title: 'Ebbinghaus Curve Logic',
    subtitle: 'Spaced repetition fundamentals',
    category: 'Psychology',
    strength: 62,
    status: 'active',
    dueTime: 'Due in 12h',
    icon: 'psychology',
    color: 'primary',
    summary: 'Spaced repetition helps to fight memory decay over time by reviewing material at increasing intervals.',
  }
];

interface LibraryViewProps {
  autoOpenAdd?: boolean;
}

export const LibraryView: React.FC<LibraryViewProps> = ({ autoOpenAdd }) => {
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LIBRARY);
  const [isAdding, setIsAdding] = useState(autoOpenAdd || false);
  const [newTitle, setNewTitle] = useState('');
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [pdfFileName, setPdfFileName] = useState<string>('');
  const [newSummary, setNewSummary] = useState('');
  
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  
  const [reminderTime, setReminderTime] = useState<string>('');
  const [reminderEmail, setReminderEmail] = useState<string>('');
  const [showReminderSetting, setShowReminderSetting] = useState(false);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [editSummaryText, setEditSummaryText] = useState('');
  const [editReminderTime, setEditReminderTime] = useState('');

  const [activeTab, setActiveTab] = useState<'LESSONS' | 'REVIEWS' | 'ARCHIVE'>('LESSONS');
  const [reviewLessonId, setReviewLessonId] = useState<string | null>(null);
  const [reviewTextInput, setReviewTextInput] = useState('');

  useEffect(() => {
    if (!reminderTime) return;
    const interval = setInterval(() => {
      const now = new Date();
      const currentH = now.getHours().toString().padStart(2, '0');
      const currentM = now.getMinutes().toString().padStart(2, '0');
      const currentTimeStr = `${currentH}:${currentM}`;
      
      if (currentTimeStr === reminderTime) {
        const pendingLessons = lessons.filter(l => l.status === 'active' || l.status === 'overdue');
        if (pendingLessons.length > 0) {
          alert(`⏰ Reminder! You have ${pendingLessons.length} pending lessons to review!`);
          
          // Send automated email for the first pending lesson
          const targetEmail = reminderEmail || 'chaigowda057@gmail.com';
          fetch('http://localhost:3001/api/send-reminder', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: pendingLessons[0].title,
              summary: pendingLessons[0].summary,
              emailTo: targetEmail
            })
          })
          .then(res => res.json())
          .then(data => {
            if (data.success) {
              console.log(`Automated Reminder Email sent successfully to ${targetEmail}`);
              alert(`Real automated email dispatched to ${targetEmail}!`);
            } else {
              alert('Failed to send email. Ensure you configured your Gmail App Password in the .env file.');
            }
          })
          .catch(console.error);
        }
      }
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [reminderTime, lessons]);

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };
  
  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter(l => l.id !== id));
  };
  
  const handleSaveEdit = () => {
    setLessons(lessons.map(l => l.id === editingLessonId ? {
      ...l, 
      summary: editSummaryText, 
      dueTime: editReminderTime ? `Due at ${editReminderTime}` : l.dueTime 
    } : l));
    setEditingLessonId(null);
  };
  
  const handleSimulateAISummary = () => {
    setIsGenerating(true);
    setNewSummary('');
    setTimeout(() => {
      setNewSummary('🎯 AI Generated Summary: This document covers essential methodologies, highlighting spaced repetition, active recall, and dynamic knowledge structuring to aid faster learning.');
      setIsGenerating(false);
    }, 1500);
  };
  
  const handleArchive = (id: string) => {
    setLessons(lessons.map(l => l.id === id ? { ...l, isArchived: !l.isArchived } : l));
  };
  
  const handleSaveReview = () => {
    setLessons(lessons.map(l => l.id === reviewLessonId ? { ...l, reviewText: reviewTextInput } : l));
    setReviewLessonId(null);
  };
  
  const handleSendImmediateReminder = (lesson: Lesson) => {
    const targetEmail = reminderEmail || 'chaigowda057@gmail.com';
    fetch('http://localhost:3001/api/send-reminder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: lesson.title,
        summary: lesson.summary,
        emailTo: targetEmail
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        // Construct Google Calendar Link
        const eventTitle = encodeURIComponent(`Review: ${lesson.title}`);
        const eventDetail = encodeURIComponent(`Intervention session for ${lesson.title}. Summary: ${lesson.summary?.substring(0, 100)}...`);
        const now = new Date();
        const future = new Date(Date.now() + 3600000);
        const startStr = now.toISOString().replace(/-|:|\.\d+/g, '');
        const endStr = future.toISOString().replace(/-|:|\.\d+/g, '');
        const calUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${eventDetail}&dates=${startStr}/${endStr}`;

        alert(`Cognitive sync successful! Email dispatched to ${targetEmail}. Checking Google Calendar sync...`);
        // Force open Google Calendar event creation
        window.open(calUrl, '_blank');
      } else {
        alert('Failed to send email. Check your .env file credentials.');
      }
    })
    .catch(console.error);
  };

  const handleAddLesson = () => {
    if (!newTitle) return;
    const newLesson: Lesson = {
      id: Math.random().toString(),
      title: newTitle,
      subtitle: pdfUploaded ? 'Imported from PDF' : 'Manual Entry',
      category: 'General',
      strength: 0,
      status: 'active',
      dueTime: 'Due in 24h',
      icon: 'code',
      color: 'primary',
      summary: newSummary,
      isPdfUploaded: pdfUploaded
    };
    setLessons([newLesson, ...lessons]);
    setIsAdding(false);
    setNewTitle('');
    setPdfUploaded(false);
    setPdfFileName('');
    setNewSummary('');
  };

  const selectedSummaries = lessons.filter(l => selectedIds.has(l.id) && l.summary);
  
  const filteredLessons = lessons.filter(l => {
    if (activeTab === 'ARCHIVE') return l.isArchived;
    if (activeTab === 'REVIEWS') return !l.isArchived && l.reviewText;
    return !l.isArchived;
  });

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <h1 className="text-6xl font-black tracking-tighter text-on-surface">My Library</h1>
          <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
            Curate your cognitive assets. Manage active learning cycles and archival knowledge bases.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowReminderSetting(!showReminderSetting)}
            className="px-6 py-4 rounded-full bg-surface-high text-on-surface font-bold flex items-center gap-2 hover:bg-surface-highest transition-colors"
          >
            <Bell size={20} />
            {reminderTime ? `Reminder: ${reminderTime}` : 'Set Reminder'}
          </button>
          <button 
            onClick={() => setIsAdding(true)}
            className="px-8 py-4 rounded-full primary-gradient text-on-primary-container font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform active:scale-95"
          >
            <PlusCircle size={20} />
            New Lesson
          </button>
        </div>
      </div>

      {showReminderSetting && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-surface-high rounded-2xl border border-outline-variant/20 flex flex-col md:flex-row gap-6 items-center flex-wrap">
          <div className="flex gap-4 items-center">
             <Clock size={24} className="text-primary" />
             <span className="text-on-surface font-bold">Time:</span>
             <input 
               type="time" 
               value={reminderTime}
               onChange={(e) => setReminderTime(e.target.value)}
               className="bg-surface px-4 py-2 rounded-xl text-on-surface outline-none border border-outline-variant/30 focus:border-primary"
             />
          </div>
          <div className="flex gap-4 items-center">
             <span className="text-on-surface font-bold">Email to Send to:</span>
             <input 
               type="email" 
               placeholder="chaigowda057@gmail.com"
               value={reminderEmail}
               onChange={(e) => setReminderEmail(e.target.value)}
               className="bg-surface px-4 py-2 rounded-xl text-on-surface outline-none border border-outline-variant/30 focus:border-primary min-w-[250px]"
             />
          </div>
          <span className="text-sm text-on-surface-variant italic md:w-full">This email will receive automated push reminders precisely at the set time for all pending lessons.</span>
        </motion.div>
      )}

      {isAdding && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-surface-high rounded-3xl border border-primary/30 flex flex-col gap-4">
          <h3 className="text-xl font-bold text-on-surface">Add New Lesson</h3>
          <input 
            type="text" 
            placeholder="Lesson Title" 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="bg-surface p-4 rounded-xl text-on-surface outline-none focus:border-primary border border-transparent"
          />
          
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer text-on-surface-variant hover:text-primary transition-colors">
              <input 
                type="file" 
                accept="application/pdf"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setPdfUploaded(true);
                    setPdfFileName(e.target.files[0].name);
                  } else {
                    setPdfUploaded(false);
                    setPdfFileName('');
                  }
                }} 
                className="hidden" 
              />
              <div className="px-4 py-2 border-2 border-dashed border-outline-variant/30 rounded-lg flex items-center gap-2 hover:border-primary/50 transition-colors">
                <FileText size={18} />
                <span className="text-sm font-bold">Select PDF File</span>
              </div>
            </label>
          </div>

          {pdfUploaded && (
            <div className="p-4 bg-primary/10 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold">
                <FileText size={20} /> PDF Attached: {pdfFileName}
              </div>
              <button 
                onClick={handleSimulateAISummary}
                disabled={isGenerating}
                className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary font-bold rounded-lg text-sm transition-colors disabled:opacity-50"
              >
                {isGenerating ? 'AI is analyzing PDF...' : newSummary ? 'Regenerate AI Summary' : 'Summarize with AI'}
              </button>
              {newSummary && (
                <textarea 
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  className="w-full bg-surface p-3 rounded-lg text-sm text-on-surface opacity-80 h-24 outline-none border border-outline-variant/30 focus:border-primary"
                  placeholder="Summary..."
                />
              )}
            </div>
          )}

          <div className="flex gap-4 mt-2">
            <button onClick={handleAddLesson} className="px-6 py-2 bg-primary text-on-primary-container rounded-full font-bold hover:opacity-90 transition-opacity">
              Save Lesson
            </button>
            <button onClick={() => setIsAdding(false)} className="px-6 py-2 bg-surface hover:bg-surface-highest text-on-surface rounded-full font-bold transition-colors">
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      {selectedIds.size > 0 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-between p-4 bg-tertiary/20 rounded-2xl border border-tertiary/30">
          <span className="text-on-surface font-black px-4">{selectedIds.size} Lessons Selected</span>
          <button 
            onClick={() => setShowSummaryModal(true)}
            className="px-6 py-2 bg-tertiary text-on-primary-container rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <BookOpen size={18} /> View Summary Shortcut
          </button>
        </motion.div>
      )}

      <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar border-b border-outline-variant/10">
        <Tab label="LESSONS" active={activeTab === 'LESSONS'} onClick={() => setActiveTab('LESSONS')} />
        <Tab label="REVIEWS" active={activeTab === 'REVIEWS'} onClick={() => setActiveTab('REVIEWS')} />
        <Tab label="ARCHIVE" active={activeTab === 'ARCHIVE'} onClick={() => setActiveTab('ARCHIVE')} />
        <div className="ml-auto flex gap-4">
          <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
            <Search size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredLessons.map(lesson => (
          <div key={lesson.id} className="relative group">
            <LessonCard 
              lesson={lesson} 
              onClick={() => toggleSelection(lesson.id)} 
              onDelete={() => handleDeleteLesson(lesson.id)}
              onArchive={() => handleArchive(lesson.id)}
              onReview={() => {
                setReviewLessonId(lesson.id);
                setReviewTextInput(lesson.reviewText || '');
              }}
              onEdit={() => {
                setEditingLessonId(lesson.id);
                setEditSummaryText(lesson.summary || '');
              }}
              onSetReminder={() => handleSendImmediateReminder(lesson)}
            />
            <div className="absolute top-4 right-4 z-10">
               <input 
                 type="checkbox" 
                 checked={selectedIds.has(lesson.id)} 
                 onChange={() => toggleSelection(lesson.id)}
                 className="w-6 h-6 accent-tertiary cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
               />
               {selectedIds.has(lesson.id) && (
                 <CheckSquare size={24} className="text-tertiary absolute inset-0 pointer-events-none" />
               )}
            </div>
          </div>
        ))}
        {filteredLessons.length === 0 && (
          <div className="col-span-full py-20 text-center text-on-surface-variant">
             <p className="text-xl font-bold">No lessons found in this section.</p>
          </div>
        )}
      </div>

      {showSummaryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-surface text-on-surface p-8 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <h2 className="text-3xl font-black mb-6">Lesson Summaries Shortcut</h2>
            {selectedSummaries.length > 0 ? (
              <div className="space-y-6">
                {selectedSummaries.map((l) => (
                  <div key={l.id} className="p-4 bg-surface-high rounded-xl border border-outline-variant/10">
                    <h3 className="text-xl font-bold text-primary mb-2">{l.title}</h3>
                    <p className="text-on-surface opacity-90 leading-relaxed text-sm">{l.summary}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-on-surface-variant italic">No summaries available for the selected lessons.</p>
            )}
            <button 
              onClick={() => setShowSummaryModal(false)}
              className="mt-8 px-6 py-2 bg-surface-high hover:bg-surface-highest rounded-full font-bold w-full transition-colors"
            >
              Close Shortcut
            </button>
          </motion.div>
        </div>
      )}

      {editingLessonId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface text-on-surface p-8 rounded-3xl max-w-xl w-full border border-outline-variant/20 shadow-2xl">
            <h2 className="text-2xl font-black mb-4 flex items-center gap-2"><BookOpen size={24} className="text-primary"/> Manage Lesson</h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2 mb-2"><FileText size={16}/> Summary text</label>
                <textarea 
                  value={editSummaryText}
                  onChange={(e) => setEditSummaryText(e.target.value)}
                  className="w-full bg-surface-high p-4 rounded-xl text-on-surface min-h-[120px] outline-none border border-outline-variant/30 focus:border-primary"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-on-surface-variant flex items-center gap-2 mb-2"><Bell size={16}/> Set Lesson Reminder TIme</label>
                <input 
                  type="time"
                  value={editReminderTime}
                  onChange={(e) => setEditReminderTime(e.target.value)}
                  className="w-full bg-surface-high p-4 rounded-xl text-on-surface outline-none border border-outline-variant/30 focus:border-primary"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button 
                onClick={handleSaveEdit}
                className="flex-1 px-6 py-3 bg-primary text-on-primary-container rounded-full font-bold hover:opacity-90 transition-opacity"
              >
                Save Changes
              </button>
              <button 
                onClick={() => setEditingLessonId(null)}
                className="flex-1 px-6 py-3 bg-surface-high hover:bg-surface-highest text-on-surface rounded-full font-bold transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {reviewLessonId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface text-on-surface p-8 rounded-3xl max-w-xl w-full border border-primary/30 shadow-2xl">
            <h2 className="text-2xl font-black mb-4 flex items-center gap-2"><Star size={24} className="text-primary"/> Personal Lesson Review</h2>
            <p className="text-on-surface-variant text-sm mb-6">Write down your personal insights, difficult concepts, or key takeaways for this lesson.</p>
            
            <textarea 
              value={reviewTextInput}
              onChange={(e) => setReviewTextInput(e.target.value)}
              placeholder="This lesson really helped me understand..."
              className="w-full bg-surface-high p-4 rounded-xl text-on-surface min-h-[160px] outline-none border border-outline-variant/30 focus:border-primary"
            />
            
            <div className="flex gap-4 mt-8">
              <button 
                onClick={handleSaveReview}
                className="flex-1 px-6 py-3 bg-primary text-on-primary-container rounded-full font-bold hover:opacity-90 transition-opacity flex justify-center items-center gap-2"
              >
                <CheckSquare size={18} /> Save Review
              </button>
              <button 
                onClick={() => setReviewLessonId(null)}
                className="flex-1 px-6 py-3 bg-surface-high hover:bg-surface-highest text-on-surface rounded-full font-bold transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

const Tab = ({ label, active, onClick }: any) => (
  <button onClick={onClick} className={cn(
    "px-8 py-2.5 rounded-full text-sm font-bold transition-all uppercase tracking-widest outline-none",
    active ? "bg-primary text-on-primary-container shadow-lg shadow-primary/10" : "bg-surface-high text-on-surface-variant hover:text-on-surface"
  )}>
    {label}
  </button>
);
