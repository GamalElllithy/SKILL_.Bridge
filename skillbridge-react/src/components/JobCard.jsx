import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { SurfaceCard } from "./SurfaceCard";

export function JobCard({ job }) {
  return (
    <SurfaceCard className="h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="pill inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">{job.type}</span>
          <h3 className="mt-4 text-xl font-bold text-[var(--color-ink)]">{job.title}</h3>
          <p className="mt-1 text-sm text-[var(--color-copy)]">{job.company}</p>
        </div>
        <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-2 text-sm font-bold text-[var(--color-brand)]">
          {job.match}% match
        </span>
      </div>
      <p className="mt-5 text-sm leading-6 text-[var(--color-copy)]">{job.snippet || job.reasons?.join(" · ")}</p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm text-[var(--color-copy)]">
        <span className="inline-flex items-center gap-2">
          <MapPin size={16} />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-2">
          <BriefcaseBusiness size={16} />
          {job.salary || job.track}
        </span>
      </div>
      <button
        type="button"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]"
      >
        View opportunity
        <ArrowUpRight size={16} />
      </button>
    </SurfaceCard>
  );
}
