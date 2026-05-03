import { cn } from "../utils/cn";

export function SurfaceCard({ className = "", children }) {
  return (
    <article className={cn("glass-panel noise-card rounded-[28px] p-6 sm:p-7", className)}>
      {children}
    </article>
  );
}
