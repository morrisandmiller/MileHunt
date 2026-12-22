import { Megaphone } from 'lucide-react';

export function AdSidebar() {
  return (
    <aside
      aria-label="Sponsored advertisements"
      className="w-full shrink-0 lg:sticky lg:top-24"
    >
      <div className="space-y-4">
        {/* Ad Slot 1 */}
        <div className="mh-card flex min-h-[250px] flex-col justify-between rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-nav text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Sponsored / Ad Space
            </span>
            <Megaphone className="h-3.5 w-3.5 text-slate-300" />
          </div>

          <div className="my-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-center">
            <p className="font-display text-sm font-bold text-[#0E2239]">
              Ad Banner Slot
            </p>
            <p className="mt-1 text-xs text-slate-400">
              300 × 250 · Drop partner creative here
            </p>
          </div>

          <p className="text-center text-[11px] font-medium text-slate-400">
            Reach verified Indian tech talent
          </p>
        </div>

        {/* Ad Slot 2 */}
        <div className="mh-card flex min-h-[250px] flex-col justify-between rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <span className="font-nav text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Sponsored / Ad Space
            </span>
            <Megaphone className="h-3.5 w-3.5 text-slate-300" />
          </div>

          <div className="my-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4 text-center">
            <p className="font-display text-sm font-bold text-[#0E2239]">
              Featured Hiring Partner
            </p>
            <p className="mt-1 text-xs text-slate-400">
              300 × 250 · Reserved ad placement
            </p>
          </div>

          <p className="text-center text-[11px] font-medium text-slate-400">
            MileHunt Verified Network
          </p>
        </div>
      </div>
    </aside>
  );
}
