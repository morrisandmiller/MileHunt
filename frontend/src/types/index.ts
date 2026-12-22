export type AppMode = 'seeker' | 'recruiter';
export type SortOption = 'newest' | 'salary-desc' | 'match-desc';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type AppRoute =
  | 'home'
  | 'jobs'
  | 'saved'
  | 'applications'
  | 'recruiter'
  | 'login'
  | 'register'
  | 'forgot-password';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AppMode;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  monogram: string;
  location: string;
  workMode: WorkMode;
  salary: string;
  minSalary: number;
  maxSalary: number;
  experience: string;
  match: number;
  category?: string;
  skills: string[];
  postedAgo: string;
  hiringGroup: string;
  description: string;
}

export interface ApplicationItem {
  jobId: number;
  status: string;
  stepIndex: number;
  appliedDate: string;
  note: string;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  city: string;
  exp: string;
  ctc: string;
  notice: string;
  skills: string[];
}

export type StatsModalKey =
  | 'profile-registered'
  | 'live-profiles'
  | 'hired'
  | 'post-feed';

export interface StatsPopupEntry {
  primary: string;
  secondary: string;
  badge: string;
}

export interface StatsPopupData {
  title: string;
  subtitle: string;
  items: StatsPopupEntry[];
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}
