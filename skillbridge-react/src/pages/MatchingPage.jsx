import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatedSection } from "../components/AnimatedSection";
import { CandidateCard } from "../components/CandidateCard";
import { EmptyState } from "../components/EmptyState";
import { ErrorState } from "../components/ErrorState";
import { JobCard } from "../components/JobCard";
import { LoadingState } from "../components/LoadingState";
import { SectionHeading } from "../components/SectionHeading";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function MatchingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get("mode") === "company" ? "company" : "student";
  const [mode, setMode] = useState(initialMode);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedTrack, setSelectedTrack] = useState("All");
  const deferredSearch = useDeferredValue(search);
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getMatchingData);

  if (isLoading) {
    return (
      <main className="section-shell pt-10">
        <LoadingState title="Matching talent and opportunity" copy="Loading the shared recommendation engine." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="section-shell pt-10">
        <ErrorState onRetry={reload} />
      </main>
    );
  }

  function updateMode(nextMode) {
    setMode(nextMode);
    setSearchParams(nextMode === "company" ? { mode: "company" } : {});
  }

  // The deferred value keeps filtering responsive if this dataset grows during backend integration.
  const filteredJobs = useMemo(() => {
    const term = deferredSearch.trim().toLowerCase();

    return data.jobs.filter((job) => {
      const matchesType = selectedType === "All" || job.type === selectedType;
      const matchesTrack = selectedTrack === "All" || job.track === selectedTrack;
      const matchesSearch =
        term.length === 0 ||
        `${job.title} ${job.company} ${job.track} ${job.location}`.toLowerCase().includes(term);

      return matchesType && matchesTrack && matchesSearch;
    });
  }, [data.jobs, deferredSearch, selectedTrack, selectedType]);

  const filteredCandidates = useMemo(() => {
    const term = deferredSearch.trim().toLowerCase();

    return data.candidates.filter((candidate) => {
      const matchesTrack = selectedTrack === "All" || candidate.track === selectedTrack;
      const matchesSearch =
        term.length === 0 ||
        `${candidate.name} ${candidate.track} ${candidate.summary}`.toLowerCase().includes(term);

      return matchesTrack && matchesSearch;
    });
  }, [data.candidates, deferredSearch, selectedTrack]);

  return (
    <main className="section-shell space-y-8 pt-10">
      <AnimatedSection>
        <SurfaceCard className="overflow-hidden p-0">
          <div className="grid gap-8 bg-[linear-gradient(120deg,rgba(16,32,51,0.95),rgba(15,118,110,0.92))] p-8 text-white lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/74">
                Shared matching engine
              </span>
              <h1 className="display-title mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                One interface that makes both sides feel intelligently matched.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/74">
                Students see where they can win now. Companies see which candidates deserve immediate attention.
              </p>
            </div>
            <div className="rounded-[26px] border border-white/12 bg-white/8 p-6">
              <div className="flex flex-wrap gap-3">
                {["Live filters", "Deferred search", "Backend-ready data layer"].map((item) => (
                  <span key={item} className="rounded-full border border-white/12 bg-white/10 px-3 py-2 text-xs font-semibold text-white/82">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-white/72">
                The interaction model is fast on purpose. Search updates stay smooth even when the dataset grows, which
                is why the page uses deferred filtering.
              </p>
            </div>
          </div>
        </SurfaceCard>
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <SurfaceCard>
            <SectionHeading
              eyebrow="Mode switch"
              title="Pick the perspective you want to demo"
              copy="This single surface showcases the product’s core differentiator: symmetrical matching intelligence."
            />
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { key: "student", label: "Student mode" },
                { key: "company", label: "Company mode" }
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => updateMode(option.key)}
                  className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                    mode === option.key
                      ? "bg-[var(--color-ink)] text-white"
                      : "border border-[var(--color-border)] bg-white/80 text-[var(--color-copy)]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[var(--color-copy)]">Search</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={mode === "student" ? "Search roles, companies, or tracks" : "Search candidates or skills"}
                  className="w-full rounded-2xl border border-[var(--color-border)] bg-white/85 px-4 py-3 outline-none transition focus:border-[var(--color-brand)]"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[var(--color-copy)]">Track</span>
                <select
                  value={selectedTrack}
                  onChange={(event) => setSelectedTrack(event.target.value)}
                  className="w-full rounded-2xl border border-[var(--color-border)] bg-white/85 px-4 py-3 outline-none transition focus:border-[var(--color-brand)]"
                >
                  {data.filters.tracks.map((track) => (
                    <option key={track}>{track}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[var(--color-copy)]">Type</span>
                <select
                  value={selectedType}
                  onChange={(event) => setSelectedType(event.target.value)}
                  disabled={mode === "company"}
                  className="w-full rounded-2xl border border-[var(--color-border)] bg-white/85 px-4 py-3 outline-none transition focus:border-[var(--color-brand)] disabled:opacity-50"
                >
                  {data.filters.types.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.09}>
        <SectionHeading
          eyebrow={mode === "student" ? "Student recommendations" : "Company recommendations"}
          title={mode === "student" ? "Best-fit jobs right now" : "Best-fit candidates right now"}
          copy={
            mode === "student"
              ? "Every role here reflects track fit, readiness, and proof of work."
              : "Every candidate here foregrounds readiness, signal quality, and role alignment."
          }
        />

        {mode === "student" ? (
          filteredJobs.length ? (
            <div className="mt-8 grid gap-5 xl:grid-cols-3">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                title="No jobs match these filters"
                copy="Try widening the track or type filter, or clear the search input to bring more roles back into view."
              />
            </div>
          )
        ) : filteredCandidates.length ? (
          <div className="mt-8 grid gap-5 xl:grid-cols-3">
            {filteredCandidates.map((candidate) => (
              <CandidateCard key={candidate.id} candidate={candidate} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <EmptyState
              title="No candidates match these filters"
              copy="Try broadening the track filter or removing the search term to see more talent options."
            />
          </div>
        )}
      </AnimatedSection>
    </main>
  );
}
