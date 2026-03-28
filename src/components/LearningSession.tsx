import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  Brain,
  Zap,
  Clock,
  Play,
  Pause,
  RefreshCw,
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SessionProps {
  onClose: () => void;
}

type Difficulty = 'easy' | 'medium' | 'hard';

const STORAGE_KEY = 'mnemo_session_progress';

export const LearningSession: React.FC<SessionProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
  // Timer State
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  
  // Adaptive Difficulty State
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [streak, setStreak] = useState(0);

  // Performance Metrics
  const [stats, setStats] = useState({
    remembered: 0,
    struggled: 0,
    forgot: 0
  });

  const [lastSaved, setLastSaved] = useState<string | null>(null);

  // Load saved progress on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setStep(parsed.step || 0);
        setSeconds(parsed.seconds || 0);
        setStats(parsed.stats || { remembered: 0, struggled: 0, forgot: 0 });
        setDifficulty(parsed.difficulty || 'medium');
        setStreak(parsed.streak || 0);
        setLastSaved(new Date(parsed.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      } catch (e) {
        console.error("Failed to parse saved session data", e);
      }
    }
  }, []);

  // Auto-save logic
  useEffect(() => {
    if (isComplete) return;

    const saveInterval = setInterval(() => {
      const dataToSave = {
        step,
        seconds,
        stats,
        difficulty,
        streak,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      setLastSaved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      console.log("Session auto-saved at", new Date().toLocaleTimeString());
    }, 120000); // 2 minutes

    return () => clearInterval(saveInterval);
  }, [step, seconds, stats, difficulty, streak, isComplete]);

  const allCards = [
    {
      id: 1,
      difficulty: 'easy',
      title: "React Basics",
      concept: "Web Development",
      question: "What is JSX?",
      hint: "Think about how we combine HTML-like syntax with JavaScript.",
      answer: "JSX stands for JavaScript XML. It allows us to write HTML in React and place them in the DOM without any createElement() and/or appendChild() methods.",
      example: "const element = <h1>Hello, world!</h1>;"
    },
    {
      id: 2,
      difficulty: 'medium',
      title: "useCallback Hook",
      concept: "Memoization in React",
      question: "What is the primary purpose of the useCallback hook in React?",
      hint: "It's about preventing unnecessary re-renders of child components that use reference equality.",
      answer: "It returns a memoized version of the callback that only changes if one of the dependencies has changed. This is useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary renders.",
      example: "const memoizedCallback = useCallback(() => { doSomething(a, b); }, [a, b]);"
    },
    {
      id: 3,
      difficulty: 'hard',
      title: "Reconciliation Algorithm",
      concept: "React Internals",
      question: "Explain the 'Diffing' algorithm in React's reconciliation process.",
      hint: "Consider the assumptions React makes about element types and keys.",
      answer: "React implements a heuristic O(n) algorithm based on two assumptions: 1. Two elements of different types will produce different trees. 2. The developer can hint at which child elements may be stable across different renders with a 'key' prop.",
      example: "When comparing two React DOM elements of the same type, React looks at the attributes of both, keeps the same underlying DOM node, and only updates the changed attributes."
    },
    {
      id: 4,
      difficulty: 'easy',
      title: "State Management",
      concept: "React Basics",
      question: "What is the difference between props and state?",
      hint: "One is passed down, the other is internal.",
      answer: "Props are passed to a component (similar to function parameters) whereas state is managed within the component (similar to variables declared within a function).",
      example: "props are read-only, state can be changed using setState or the updater function from useState."
    },
    {
      id: 5,
      difficulty: 'medium',
      title: "Ebbinghaus Forgetting Curve",
      concept: "Cognitive Psychology",
      question: "How does the rate of forgetting change over time according to Ebbinghaus?",
      hint: "It's steepest right after the learning event.",
      answer: "The rate of forgetting is steepest immediately after learning and then levels off over time. Spaced repetition leverages this by scheduling reviews just before recall probability drops significantly.",
      example: "Retention drops to ~40% within the first 24 hours without review."
    },
    {
      id: 6,
      difficulty: 'hard',
      title: "Cognitive Load Theory",
      concept: "Educational Psychology",
      question: "What are the three types of cognitive load defined by Sweller?",
      hint: "Intrinsic, Extraneous, and ...?",
      answer: "1. Intrinsic (inherent difficulty of the material). 2. Extraneous (way information is presented). 3. Germane (processing that leads to schema construction).",
      example: "Instructional design aims to minimize extraneous load and optimize germane load."
    }
  ];

  // Filter cards based on current difficulty
  const filteredCards = allCards.filter(c => c.difficulty === difficulty);
  const currentCard = filteredCards[step % filteredCards.length];

  // Timer Logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && !isComplete) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, isComplete]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    setProgress(((step) / filteredCards.length) * 100);
  }, [step, filteredCards.length]);

  const [showHint, setShowHint] = useState(false);
  const [difficultyChanged, setDifficultyChanged] = useState<string | null>(null);

  const handlePerformance = (type: 'forgot' | 'struggled' | 'remembered') => {
    // Update Stats
    setStats(prev => ({ ...prev, [type]: prev[type] + 1 }));

    let nextDifficulty = difficulty;
    if (type === 'remembered') {
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak >= 2) {
        if (difficulty === 'easy') nextDifficulty = 'medium';
        else if (difficulty === 'medium') nextDifficulty = 'hard';
        
        if (nextDifficulty !== difficulty) {
          setDifficultyChanged(`Difficulty increased to ${nextDifficulty.toUpperCase()}`);
          setTimeout(() => setDifficultyChanged(null), 3000);
          setDifficulty(nextDifficulty);
        }
        setStreak(0);
      }
    } else if (type === 'forgot') {
      setStreak(0);
      if (difficulty === 'hard') nextDifficulty = 'medium';
      else if (difficulty === 'medium') nextDifficulty = 'easy';
      
      if (nextDifficulty !== difficulty) {
        setDifficultyChanged(`Difficulty decreased to ${nextDifficulty.toUpperCase()}`);
        setTimeout(() => setDifficultyChanged(null), 3000);
        setDifficulty(nextDifficulty);
      }
    }
    
    setIsFlipped(false);
    setShowHint(false);

    if (step + 1 >= filteredCards.length) {
      setIsComplete(true);
      setIsActive(false);
      localStorage.removeItem(STORAGE_KEY);
    } else {
      setStep(s => s + 1);
    }
  };

  const resetTimer = () => {
    setSeconds(0);
    setIsActive(true);
  };

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isComplete) {
    const totalReviewed = stats.remembered + stats.struggled + stats.forgot;
    const accuracy = Math.round((stats.remembered / totalReviewed) * 100);
    
    let assessment = "Excellent retention. Your neural pathways are strengthening significantly.";
    if (accuracy < 80) assessment = "Solid progress. A few more sessions will solidify these concepts.";
    if (accuracy < 50) assessment = "Challenging session. Spaced repetition will help bridge these gaps over time.";

    return (
      <div className="fixed inset-0 bg-surface z-[100] flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
        <InteractiveBackground mousePos={mousePos} />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[120px] -z-10" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="w-full max-w-3xl bg-surface-low/80 backdrop-blur-xl rounded-[3rem] p-12 md:p-20 border border-outline-variant/10 shadow-2xl space-y-12 text-center relative z-10"
        >
          <div className="space-y-4">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={40} className="text-primary" />
            </div>
            <h2 className="text-5xl font-black tracking-tighter">Session Complete</h2>
            <p className="text-on-surface-variant text-lg max-w-md mx-auto leading-relaxed">
              {assessment}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SummaryStat label="Time Spent" value={formatTime(seconds)} icon={Clock} />
            <SummaryStat label="Cards Reviewed" value={totalReviewed.toString()} icon={Layers} />
            <SummaryStat label="Accuracy" value={`${accuracy}%`} icon={Zap} />
          </div>

          <div className="pt-4 border-t border-outline-variant/10">
            <div className="flex justify-center gap-12">
              <BreakdownStat label="Remembered" count={stats.remembered} color="text-primary" />
              <BreakdownStat label="Struggled" count={stats.struggled} color="text-tertiary" />
              <BreakdownStat label="Forgot" count={stats.forgot} color="text-error" />
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={onClose}
              className="px-12 py-5 primary-gradient text-on-primary-container font-black rounded-full shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
            >
              Return to Dashboard
            </button>
            <button 
              onClick={() => {
                setStep(0);
                setIsComplete(false);
                setSeconds(0);
                setIsActive(true);
                setStats({ remembered: 0, struggled: 0, forgot: 0 });
                localStorage.removeItem(STORAGE_KEY);
              }}
              className="px-12 py-5 bg-surface-high text-on-surface font-black rounded-full border border-outline-variant/10 hover:bg-surface-highest transition-colors"
            >
              Restart Session
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-surface z-[100] flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden">
      <InteractiveBackground mousePos={mousePos} />
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[120px] -z-10" />

      {/* Difficulty Change Notification */}
      <AnimatePresence>
        {difficultyChanged && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-[110] px-6 py-3 bg-primary text-on-primary-container rounded-2xl shadow-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3"
          >
            <Zap size={16} className="animate-pulse" />
            {difficultyChanged}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={onClose}
            aria-label="Close session"
            className="p-3 rounded-full bg-surface-high hover:bg-surface-highest transition-colors border border-outline-variant/10"
          >
            <X size={20} />
          </button>
          <div>
            <h2 className="text-xl font-black tracking-tight">{currentCard.title}</h2>
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{currentCard.concept}</p>
              <div className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border",
                difficulty === 'easy' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                difficulty === 'medium' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                "bg-rose-500/10 text-rose-400 border-rose-500/20"
              )}>
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full animate-pulse",
                  difficulty === 'easy' ? "bg-emerald-400" :
                  difficulty === 'medium' ? "bg-amber-400" :
                  "bg-rose-400"
                )} />
                {difficulty} Level
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          {/* Timer Controls */}
          <div className="flex items-center gap-2 bg-surface-high rounded-2xl p-1 border border-outline-variant/10 shadow-sm">
            <button 
              onClick={() => setIsActive(!isActive)}
              aria-label={isActive ? "Pause session" : "Resume session"}
              className={cn(
                "p-2 rounded-xl transition-all flex items-center gap-2 px-3",
                isActive ? "text-primary hover:bg-primary/10" : "bg-primary text-on-primary-container shadow-lg"
              )}
            >
              {isActive ? <Pause size={16} /> : <Play size={16} />}
              {!isActive && <span className="text-[10px] font-black uppercase tracking-widest">Paused</span>}
            </button>
            <button 
              onClick={resetTimer}
              aria-label="Reset timer"
              className="p-2 hover:bg-surface-highest rounded-xl transition-colors text-on-surface-variant"
            >
              <RefreshCw size={16} />
            </button>
            <div className="px-4 flex items-center gap-2 border-l border-outline-variant/10 ml-1">
              <Clock size={14} className="text-on-surface-variant" />
              <span className="text-sm font-mono font-bold text-on-surface">{formatTime(seconds)}</span>
            </div>
          </div>

          <div className="hidden md:block w-48 h-1.5 bg-surface-high rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-primary shadow-[0_0_10px_rgba(208,188,255,0.4)]"
            />
          </div>
          <span className="text-xs font-black text-primary uppercase tracking-widest">{step + 1} / {filteredCards.length}</span>
        </div>
      </header>

      {/* Main Card Area */}
      <main className="w-full max-w-4xl flex flex-col items-center">
        <div className="perspective-1000 w-full">
          <motion.div 
            key={step}
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="relative w-full aspect-[16/10] md:aspect-[16/9] preserve-3d"
          >
            {/* Front Side (Question) */}
            <div className={cn(
              "absolute inset-0 backface-hidden bg-surface-low rounded-[3rem] p-12 md:p-20 border border-outline-variant/10 shadow-2xl flex flex-col justify-center overflow-hidden",
              isFlipped && "pointer-events-none"
            )}>
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-outline) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
              <div className="relative z-10 space-y-12">
                <div className="space-y-8">
                  <span className="text-xs font-black tracking-[0.4em] text-primary/40 uppercase block">Inquiry</span>
                  <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight text-on-surface">
                    {currentCard.question}
                  </h3>
                  
                  {/* Hint System */}
                  <AnimatePresence>
                    {showHint ? (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-6 bg-tertiary/5 border border-tertiary/20 rounded-2xl"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Brain size={14} className="text-tertiary" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-tertiary">Cognitive Hint</span>
                        </div>
                        <p className="text-sm text-on-surface-variant italic">{currentCard.hint}</p>
                      </motion.div>
                    ) : (
                      <button 
                        onClick={() => setShowHint(true)}
                        className="text-[10px] font-black uppercase tracking-widest text-tertiary/60 hover:text-tertiary transition-colors flex items-center gap-2"
                      >
                        <Brain size={14} />
                        Need a hint?
                      </button>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <button 
                onClick={() => setIsFlipped(true)}
                className="absolute bottom-12 right-12 px-10 py-4 bg-primary text-on-primary-container font-black rounded-full shadow-xl shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-3"
              >
                Reveal Insight
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Back Side (Answer) */}
            <div className={cn(
              "absolute inset-0 backface-hidden bg-surface-low rounded-[3rem] p-12 md:p-20 border border-outline-variant/10 shadow-2xl flex flex-col justify-center overflow-hidden rotate-y-180",
              !isFlipped && "pointer-events-none"
            )}>
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-outline) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
              <div className="relative z-10 space-y-10">
                <div className="space-y-4">
                  <span className="text-xs font-black tracking-[0.4em] text-tertiary/60 uppercase block">Crystallized Knowledge</span>
                  <p className="text-2xl md:text-3xl font-bold leading-relaxed text-on-surface">
                    {currentCard.answer}
                  </p>
                </div>
                
                <div className="p-8 bg-surface-high rounded-3xl border border-outline-variant/10 font-mono text-sm text-primary leading-relaxed">
                  <div className="flex items-center gap-2 mb-4 opacity-40">
                    <Zap size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Implementation Example</span>
                  </div>
                  {currentCard.example}
                </div>
              </div>

              <button 
                onClick={() => setIsFlipped(false)}
                className="absolute top-12 right-12 p-3 bg-surface-high text-on-surface-variant rounded-full border border-outline-variant/10 hover:bg-surface-highest transition-colors"
                title="Flip Back"
              >
                <Layers size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Action Controls */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {isFlipped ? (
            <>
              <ActionButton 
                icon={RotateCcw} 
                label="Forgot" 
                color="text-error" 
                onClick={() => handlePerformance('forgot')}
                description="Reset Curve"
              />
              <ActionButton 
                icon={AlertCircle} 
                label="Struggled" 
                color="text-tertiary" 
                onClick={() => handlePerformance('struggled')}
                description="Short Interval"
              />
              <ActionButton 
                icon={CheckCircle2} 
                label="Remembered" 
                color="text-primary" 
                onClick={() => handlePerformance('remembered')}
                description="Extend Curve"
                primary
              />
            </>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <p className="text-on-surface-variant font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">
                Reflect deeply before revealing
              </p>
              <button 
                onClick={() => setIsFlipped(true)}
                className="px-8 py-3 bg-surface-high text-on-surface-variant text-[10px] font-black uppercase tracking-widest rounded-full border border-outline-variant/10 hover:bg-surface-highest transition-colors"
              >
                Flip Card
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer Stats */}
      <footer className="absolute bottom-0 left-0 right-0 p-12 flex justify-center gap-16 opacity-40">
        <SessionStat label="Focus Depth" value={isActive ? "High" : "Paused"} />
        <SessionStat label="Neural Load" value={difficulty.toUpperCase()} />
        <SessionStat label="Streak" value={streak} />
        {lastSaved && <SessionStat label="Auto-Saved" value={lastSaved} />}
      </footer>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

const ActionButton = ({ icon: Icon, label, color, onClick, description, primary }: any) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex flex-col items-center gap-3 px-10 py-6 rounded-[2rem] transition-all hover:scale-105 active:scale-95 border border-outline-variant/10",
      primary ? "bg-primary text-on-primary-container shadow-xl shadow-primary/10" : "bg-surface-high hover:bg-surface-highest"
    )}
  >
    <Icon size={28} className={cn(primary ? "text-on-primary-container" : color)} />
    <div className="text-center">
      <p className="text-sm font-black uppercase tracking-widest">{label}</p>
      <p className="text-[9px] font-bold opacity-40 uppercase tracking-widest mt-1">{description}</p>
    </div>
  </button>
);

const SessionStat = ({ label, value }: any) => (
  <div className="text-center">
    <p className="text-[10px] font-black uppercase tracking-widest mb-1">{label}</p>
    <p className="text-sm font-bold text-on-surface">{value}</p>
  </div>
);

const SummaryStat = ({ label, value, icon: Icon }: any) => (
  <div className="bg-surface-high p-8 rounded-3xl border border-outline-variant/10 flex flex-col items-center gap-4">
    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
      <Icon size={24} className="text-primary" />
    </div>
    <div>
      <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-1">{label}</p>
      <p className="text-2xl font-black text-on-surface">{value}</p>
    </div>
  </div>
);

const BreakdownStat = ({ label, count, color }: any) => (
  <div className="text-center">
    <p className={cn("text-2xl font-black mb-1", color)}>{count}</p>
    <p className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant">{label}</p>
  </div>
);

const InteractiveBackground = ({ mousePos }: { mousePos: { x: number, y: number } }) => {
  const nodes = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          initial={{ x: `${node.x}%`, y: `${node.y}%` }}
          animate={{
            x: [`${node.x}%`, `${(node.x + 10) % 100}%`, `${node.x}%`],
            y: [`${node.y}%`, `${(node.y + 10) % 100}%`, `${node.y}%`],
          }}
          transition={{
            duration: node.duration,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: 'absolute',
            width: node.size,
            height: node.size,
            backgroundColor: 'var(--color-primary)',
            borderRadius: '50%',
            filter: 'blur(1px)',
            boxShadow: '0 0 10px var(--color-primary)',
          }}
        >
          {/* Subtle connection lines to mouse */}
          <motion.div
            animate={{
              opacity: [0, 0.1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '1px',
              height: '100px',
              background: 'linear-gradient(to bottom, var(--color-primary), transparent)',
              transform: `rotate(${Math.atan2(mousePos.y - (node.y * window.innerHeight / 100), mousePos.x - (node.x * window.innerWidth / 100)) * 180 / Math.PI}deg)`,
              transformOrigin: 'top center',
            }}
          />
        </motion.div>
      ))}
      
      {/* Floating orbs that react to mouse */}
      <motion.div
        animate={{
          x: mousePos.x - 100,
          y: mousePos.y - 100,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 50 }}
        className="absolute w-[200px] h-[200px] bg-primary/10 rounded-full blur-[80px]"
      />
      <motion.div
        animate={{
          x: mousePos.x - 50,
          y: mousePos.y - 50,
        }}
        transition={{ type: 'spring', damping: 40, stiffness: 40 }}
        className="absolute w-[100px] h-[100px] bg-tertiary/10 rounded-full blur-[60px]"
      />
    </div>
  );
};
