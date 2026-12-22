import { create } from 'zustand';
import {
  JOBS_DATA,
  INITIAL_SAVED_JOB_IDS,
  INITIAL_APPLICATIONS,
} from '../data/jobs';
import { INITIAL_SHORTLISTED_CANDIDATE_IDS } from '../data/candidates';
import type {
  AppMode,
  ApplicationItem,
  Job,
  SortOption,
  StatsModalKey,
  ToastMessage,
} from '../types';
import { launchConfetti } from '../utils/confetti';

interface PostJobPayload {
  title: string;
  company: string;
  location: string;
  minSalary: number;
  maxSalary: number;
  workMode: Job['workMode'];
  skills: string;
  description: string;
}

interface MileHuntState {
  mode: AppMode;
  keyword: string;
  location: string;
  activeFilter: string;
  sortBy: SortOption;
  savedOnly: boolean;
  openToWork: boolean;

  jobs: Job[];
  savedJobIds: number[];
  applications: ApplicationItem[];
  shortlistedCandidateIds: string[];
  compareJobIds: number[];

  drawerJobId: number | null;
  statsModalKey: StatsModalKey | null;
  plansModalOpen: boolean;
  compareModalOpen: boolean;
  commandPaletteOpen: boolean;
  postJobModalOpen: boolean;

  appsBadgePopKey: number;
  toast: ToastMessage | null;

  setMode: (mode: AppMode) => void;
  setKeyword: (keyword: string) => void;
  setLocation: (location: string) => void;
  setActiveFilter: (filter: string) => void;
  setSortBy: (sort: SortOption) => void;
  toggleSavedOnly: () => void;
  resetFeedFilters: () => void;
  toggleOpenToWork: () => void;

  applyToJob: (jobId: number, coords?: { x: number; y: number }) => void;
  withdrawApplication: (jobId: number) => void;
  toggleSaveJob: (jobId: number) => void;

  toggleCompareJob: (jobId: number) => void;
  clearCompare: () => void;

  toggleShortlistCandidate: (candidateId: string, candidateName: string) => void;
  postNewJob: (payload: PostJobPayload) => void;

  openJobDrawer: (jobId: number) => void;
  closeJobDrawer: () => void;
  openStatsModal: (key: StatsModalKey) => void;
  closeStatsModal: () => void;
  setPlansModalOpen: (open: boolean) => void;
  setCompareModalOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setPostJobModalOpen: (open: boolean) => void;

  showToast: (message: string, type?: 'success' | 'error') => void;
  hideToast: () => void;
}

export const useMileHuntStore = create<MileHuntState>((set, get) => ({
  mode: 'seeker',
  keyword: '',
  location: '',
  activeFilter: 'All',
  sortBy: 'newest',
  savedOnly: false,
  openToWork: true,

  jobs: [...JOBS_DATA],
  savedJobIds: [...INITIAL_SAVED_JOB_IDS],
  applications: [...INITIAL_APPLICATIONS],
  shortlistedCandidateIds: [...INITIAL_SHORTLISTED_CANDIDATE_IDS],
  compareJobIds: [],

  drawerJobId: null,
  statsModalKey: null,
  plansModalOpen: false,
  compareModalOpen: false,
  commandPaletteOpen: false,
  postJobModalOpen: false,

  appsBadgePopKey: 0,
  toast: null,

  setMode: (mode) => set({ mode }),
  setKeyword: (keyword) => set({ keyword }),
  setLocation: (location) => set({ location }),
  setActiveFilter: (activeFilter) => set({ activeFilter }),
  setSortBy: (sortBy) => set({ sortBy }),
  toggleSavedOnly: () => set((s) => ({ savedOnly: !s.savedOnly })),
  resetFeedFilters: () =>
    set({
      keyword: '',
      location: '',
      activeFilter: 'All',
      savedOnly: false,
    }),

  toggleOpenToWork: () => {
    const next = !get().openToWork;
    set({ openToWork: next });
    get().showToast(next ? 'Status set to Open to Work' : 'Job alerts paused');
  },

  applyToJob: (jobId, coords) => {
    const { jobs, applications, showToast } = get();
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    if (applications.some((a) => a.jobId === jobId)) {
      showToast(`Already applied to ${job.title} at ${job.company}`);
      return;
    }

    const newApp: ApplicationItem = {
      jobId: job.id,
      status: 'Applied',
      stepIndex: 0,
      appliedDate: 'Just now',
      note: `Application sent to ${job.hiringGroup}`,
    };

    set((s) => ({
      applications: [newApp, ...s.applications],
      appsBadgePopKey: s.appsBadgePopKey + 1,
    }));

    launchConfetti(coords?.x, coords?.y);
    showToast(`Applied to ${job.title} at ${job.company}!`);
  },

  withdrawApplication: (jobId) => {
    set((s) => ({
      applications: s.applications.filter((a) => a.jobId !== jobId),
    }));
    get().showToast('Application withdrawn');
  },

  toggleSaveJob: (jobId) => {
    const { jobs, savedJobIds, showToast } = get();
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return;

    const exists = savedJobIds.includes(jobId);
    if (exists) {
      set({ savedJobIds: savedJobIds.filter((id) => id !== jobId) });
      showToast(`Removed ${job.title} from saved jobs`);
    } else {
      set({ savedJobIds: [...savedJobIds, jobId] });
      showToast(`Saved ${job.title} for later!`);
    }
  },

  toggleCompareJob: (jobId) => {
    const { compareJobIds, showToast } = get();
    if (compareJobIds.includes(jobId)) {
      set({ compareJobIds: compareJobIds.filter((id) => id !== jobId) });
      return;
    }
    if (compareJobIds.length >= 3) {
      showToast('You can compare up to 3 jobs at once.', 'error');
      return;
    }
    set({ compareJobIds: [...compareJobIds, jobId] });
  },

  clearCompare: () => set({ compareJobIds: [] }),

  toggleShortlistCandidate: (candidateId, candidateName) => {
    const { shortlistedCandidateIds, showToast } = get();
    const exists = shortlistedCandidateIds.includes(candidateId);
    if (exists) {
      set({
        shortlistedCandidateIds: shortlistedCandidateIds.filter(
          (id) => id !== candidateId
        ),
      });
      showToast(`Removed ${candidateName} from shortlist`);
    } else {
      set({
        shortlistedCandidateIds: [...shortlistedCandidateIds, candidateId],
      });
      showToast(`${candidateName} shortlisted!`);
    }
  },

  postNewJob: (payload) => {
    const company = payload.company.trim();
    const minS = Number(payload.minSalary) || 8;
    const maxS = Math.max(minS + 2, Number(payload.maxSalary) || 14);
    const skills = payload.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newJob: Job = {
      id: Date.now(),
      title: payload.title.trim(),
      company,
      monogram: company.slice(0, 2).toUpperCase(),
      location: payload.location.trim(),
      workMode: payload.workMode,
      salary: `₹${minS}–${maxS} LPA`,
      minSalary: minS,
      maxSalary: maxS,
      experience: '1–3 yrs',
      match: 95,
      skills: skills.length ? skills : ['React', 'JavaScript'],
      postedAgo: 'Just now',
      hiringGroup: 'Recruiter Direct Post',
      description: payload.description.trim(),
    };

    set((s) => ({
      jobs: [newJob, ...s.jobs],
      postJobModalOpen: false,
    }));
    get().showToast(`Published "${newJob.title}" live to the Seeker feed!`);
  },

  openJobDrawer: (jobId) => set({ drawerJobId: jobId }),
  closeJobDrawer: () => set({ drawerJobId: null }),
  openStatsModal: (key) => set({ statsModalKey: key }),
  closeStatsModal: () => set({ statsModalKey: null }),
  setPlansModalOpen: (plansModalOpen) => set({ plansModalOpen }),
  setCompareModalOpen: (compareModalOpen) => set({ compareModalOpen }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  setPostJobModalOpen: (postJobModalOpen) => set({ postJobModalOpen }),

  showToast: (message, type = 'success') =>
    set({ toast: { id: Date.now(), message, type } }),
  hideToast: () => set({ toast: null }),
}));
