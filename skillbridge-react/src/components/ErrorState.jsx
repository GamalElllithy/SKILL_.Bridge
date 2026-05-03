export function ErrorState({ title = "Something slipped", copy, onRetry }) {
  return (
    <div className="glass-panel rounded-[28px] border border-[#f3b8a8] p-8">
      <h3 className="text-lg font-bold text-[var(--color-ink)]">{title}</h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--color-copy)]">
        {copy || "The view could not be loaded from the mock service layer. Try again or swap in a real API."}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex rounded-full bg-[var(--color-warm)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Retry
        </button>
      ) : null}
    </div>
  );
}
