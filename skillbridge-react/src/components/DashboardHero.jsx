import { Sparkles } from "lucide-react";
import { SurfaceCard } from "./SurfaceCard";

export function DashboardHero({ eyebrow, title, copy, badges = [], action }) {
  return (
    <SurfaceCard className="overflow-hidden p-0">
      <div className="grid gap-8 bg-[linear-gradient(135deg,rgba(15,118,110,0.94),rgba(20,38,58,0.9))] p-8 text-white lg:grid-cols-[1.4fr_0.9fr] lg:p-10">
        <div>
          <span className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/82">
            {eyebrow}
          </span>
          <h1 className="display-title mt-5 text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">{copy}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span key={badge} className="rounded-full border border-white/18 bg-white/10 px-4 py-2 text-sm text-white/88">
                {badge}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[26px] border border-white/10 bg-white/8 p-6">
          <div className="flex items-center gap-3 text-white/72">
            <Sparkles size={18} />
            <span className="text-sm font-semibold uppercase tracking-[0.12em]">Live insight</span>
          </div>
          <p className="mt-4 text-2xl font-bold leading-9">{action.title}</p>
          <p className="mt-3 text-sm leading-6 text-white/72">{action.copy}</p>
          {action.meta ? <p className="mt-5 text-sm font-semibold text-[#ffd7a8]">{action.meta}</p> : null}
        </div>
      </div>
    </SurfaceCard>
  );
}
