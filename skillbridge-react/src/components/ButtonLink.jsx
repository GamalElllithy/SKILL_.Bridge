import { Link } from "react-router-dom";
import { cn } from "../utils/cn";

const styles = {
  primary:
    "inline-flex items-center justify-center rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#182b40]",
  secondary:
    "inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-white/80 px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-white",
  ghost:
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-[var(--color-copy)] transition hover:bg-white/60 hover:text-[var(--color-ink)]"
};

export function ButtonLink({ to, variant = "primary", className, children }) {
  return (
    <Link to={to} className={cn(styles[variant], className)}>
      {children}
    </Link>
  );
}
