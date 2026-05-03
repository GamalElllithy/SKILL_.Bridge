export function SectionHeading({ eyebrow, title, copy, align = "left", actions }) {
  return (
    <div className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : ""}`}>
      {eyebrow ? (
        <span className="pill w-fit px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">
          {eyebrow}
        </span>
      ) : null}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className={`max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          <h2 className="display-title text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">{title}</h2>
          {copy ? <p className="mt-3 text-base leading-7 text-[var(--color-copy)]">{copy}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}
