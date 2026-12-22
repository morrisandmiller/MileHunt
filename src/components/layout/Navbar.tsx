import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import { Logo } from '../common/Logo';
import { useMileHuntStore } from '../../store/useMileHuntStore';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const mode = useMileHuntStore((s) => s.mode);
  const setMode = useMileHuntStore((s) => s.setMode);
  const savedCount = useMileHuntStore((s) => s.savedJobIds.length);
  const appsCount = useMileHuntStore((s) => s.applications.length);
  const appsBadgePopKey = useMileHuntStore((s) => s.appsBadgePopKey);
  const setPlansModalOpen = useMileHuntStore((s) => s.setPlansModalOpen);
  const setCommandPaletteOpen = useMileHuntStore((s) => s.setCommandPaletteOpen);

  const isActive = (path: string) => location.pathname === path;

  const handleModeSwitch = (nextMode: 'seeker' | 'recruiter') => {
    setMode(nextMode);
    navigate(nextMode === 'recruiter' ? '/recruiter' : '/jobs');
    setMobileMenuOpen(false);
  };

  const navLinkClass = (path: string) =>
    `font-nav cursor-pointer text-[15px] transition hover:text-[#F25C19] ${
      isActive(path)
        ? 'font-semibold text-[#F25C19]'
        : 'font-normal text-[#0E2239]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3.5 sm:px-8"
      >
        {/* Left: Custom MileHunt Binoculars SVG Logo + Wordmark */}
        <button
          type="button"
          onClick={() => {
            navigate('/');
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer transition hover:opacity-90 focus:outline-none"
        >
          <Logo />
        </button>

        {/* Center: Minimalist Space Grotesk Nav Links */}
        <div className="hidden items-center gap-8 lg:flex">
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className={navLinkClass('/jobs')}
          >
            Browse Jobs
          </button>

          <button
            type="button"
            onClick={() => navigate('/saved')}
            className={`${navLinkClass('/saved')} inline-flex items-center gap-1.5`}
          >
            <span>Saved Jobs</span>
            <span className="rounded-full bg-[#DCE8F2] px-1.5 py-0.5 text-[11px] font-semibold text-[#0E2239]">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/applications')}
            className={`${navLinkClass('/applications')} inline-flex items-center gap-1.5`}
          >
            <span>Applications</span>
            <span
              key={appsBadgePopKey}
              className={`rounded-full bg-[#F25C19]/15 px-1.5 py-0.5 text-[11px] font-semibold text-[#F25C19] ${
                appsBadgePopKey > 0 ? 'badge-pop' : ''
              }`}
            >
              {appsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/recruiter')}
            className={navLinkClass('/recruiter')}
          >
            Recruiter
          </button>

          <button
            type="button"
            onClick={() => setPlansModalOpen(true)}
            className="font-nav cursor-pointer text-[15px] font-normal text-[#0E2239] transition hover:text-[#F25C19]"
          >
            Plans
          </button>
        </div>

        {/* Right: ⌘K Search + Seeker/Recruiter Mode Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            className="font-nav inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0E2239] transition hover:border-[#0E2239]/30 hover:bg-white"
            title="Command Palette (⌘K)"
          >
            <Search className="h-3.5 w-3.5 text-[#F25C19]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
              ⌘K
            </kbd>
          </button>

          {/* Clean Seeker / Recruiter Mode Toggle */}
          <div className="hidden items-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => handleModeSwitch('seeker')}
              className={`font-nav cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                mode === 'seeker'
                  ? 'bg-[#0E2239] text-white'
                  : 'text-slate-600 hover:text-[#0E2239]'
              }`}
            >
              Seeker
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('recruiter')}
              className={`font-nav cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                mode === 'recruiter'
                  ? 'bg-[#F25C19] text-white'
                  : 'text-slate-600 hover:text-[#0E2239]'
              }`}
            >
              Recruiter
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0E2239] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 lg:hidden animate-fade-up">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                navigate('/');
                setMobileMenuOpen(false);
              }}
              className="font-nav rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-left text-sm text-[#0E2239]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/jobs');
                setMobileMenuOpen(false);
              }}
              className="font-nav rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-left text-sm text-[#0E2239]"
            >
              Browse Jobs
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/saved');
                setMobileMenuOpen(false);
              }}
              className="font-nav rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-left text-sm text-[#0E2239]"
            >
              Saved Jobs
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('/applications');
                setMobileMenuOpen(false);
              }}
              className="font-nav rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-left text-sm text-[#0E2239]"
            >
              Applications
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('recruiter')}
              className="font-nav rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-left text-sm text-[#0E2239]"
            >
              Recruiter Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setPlansModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="font-nav rounded-xl bg-[#F25C19] px-3.5 py-2.5 text-left text-sm font-semibold text-white"
            >
              Plans (₹199)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
