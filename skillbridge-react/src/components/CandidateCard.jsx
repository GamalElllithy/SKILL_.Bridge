import { ArrowUpRight } from "lucide-react";
import { SurfaceCard } from "./SurfaceCard";

export function CandidateCard({ candidate }) {
  return (
    <SurfaceCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-[var(--color-ink)]">{candidate.name}</h3>
          <p className="mt-1 text-sm text-[var(--color-copy)]">{candidate.track}</p>
        </div>
        <div className="rounded-full bg-[var(--color-brand-soft)] px-3 py-2 text-sm font-bold text-[var(--color-brand)]">
          {candidate.readiness}% ready
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-[var(--color-copy)]">{candidate.summary}</p>
      {"highlights" in candidate ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {candidate.highlights.map((item) => (
            <span key={item} className="rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-[var(--color-copy)]">
              {item}
            </span>
          ))}
        </div>
      ) : null}
      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--color-copy)]">{candidate.state || candidate.status}</span>
        <button type="button" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
          Open profile
          <ArrowUpRight size={16} />
        </button>
      </div>
    </SurfaceCard>
  );
}
