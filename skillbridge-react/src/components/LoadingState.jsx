import { motion } from "framer-motion";

export function LoadingState({ title = "Loading the next view", copy = "Pulling signals, profiles, and matching data." }) {
  return (
    <div className="glass-panel rounded-[28px] p-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            className="block h-10 w-10 rounded-full border-4 border-[var(--color-brand-soft)] border-t-[var(--color-brand)]"
          />
          <div>
            <h3 className="text-lg font-bold text-[var(--color-ink)]">{title}</h3>
            <p className="text-sm text-[var(--color-copy)]">{copy}</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-[22px] bg-white/60" />
          ))}
        </div>
      </div>
    </div>
  );
}
