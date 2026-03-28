export type View = 'dashboard' | 'library' | 'timeline' | 'insights' | 'settings' | 'session' | 'notifications' | 'support' | 'auth';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  level: number;
  password?: string;
  loginMethod: 'google' | 'github' | 'email';
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  strength: number;
  status: 'active' | 'offline' | 'overdue' | 'mastered';
  dueTime?: string;
  icon: string;
  color: string;
  summary?: string;
  isPdfUploaded?: boolean;
  reviewText?: string;
  isArchived?: boolean;
}

export interface Milestone {
  id: string;
  label: string;
  value: string;
  icon: string;
  color: string;
}
