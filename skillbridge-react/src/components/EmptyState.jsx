export function EmptyState({ title, copy }) {
  return (
    <div className="rounded-[24px] border border-dashed border-[var(--color-border)] bg-white/50 p-8 text-center">
      <h3 className="text-lg font-bold text-[var(--color-ink)]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[var(--color-copy)]">{copy}</p>
    </div>
  );
}
