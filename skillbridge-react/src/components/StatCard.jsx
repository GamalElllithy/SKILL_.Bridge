import { ArrowUpRight } from "lucide-react";
import { SurfaceCard } from "./SurfaceCard";

export function StatCard({ label, value, change }) {
  return (
    <SurfaceCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--color-copy)]">{label}</p>
          <strong className="mt-4 block text-3xl font-extrabold text-[var(--color-ink)]">{value}</strong>
        </div>
        <span className="rounded-full bg-[var(--color-brand-soft)] p-2 text-[var(--color-brand)]">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <p className="mt-6 text-sm text-[var(--color-copy)]">{change}</p>
    </SurfaceCard>
  );
}
