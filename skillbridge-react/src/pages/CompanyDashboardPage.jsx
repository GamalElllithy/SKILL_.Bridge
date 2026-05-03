import { Building2, Clock3, ScanSearch, Send } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { CandidateCard } from "../components/CandidateCard";
import { DashboardHero } from "../components/DashboardHero";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { MetricRing } from "../components/MetricRing";
import { SectionHeading } from "../components/SectionHeading";
import { StatCard } from "../components/StatCard";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function CompanyDashboardPage() {
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getCompanyDashboard);

  if (isLoading) {
    return <LoadingState title="Loading company studio" copy="Bringing in pipeline health, roles, and top candidate signals." />;
  }

  if (error) {
    return <ErrorState onRetry={reload} />;
  }

  return (
    <div className="space-y-6">
      <AnimatedSection>
        <DashboardHero
          eyebrow={data.company.industry}
          title={data.company.name}
          copy={data.company.overview}
          badges={[data.company.teamSize, data.company.hiringHealth, "Portfolio-first review"]}
          action={{
            title: "Your data roles have the cleanest hiring lane this week",
            copy: "High-fit candidates are available and already clustered around your most urgent role.",
            meta: "Best performance: Junior Business Analyst"
          }}
        />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.company.stats.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} change={item.change} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.08}>
        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <SurfaceCard>
            <SectionHeading
              eyebrow="Role board"
              title="Roles with the most decisive matching signal"
              copy="Instead of just counting applicants, the dashboard surfaces where the talent quality is actually strongest."
            />
            <div className="mt-8 space-y-4">
              {data.activeRoles.map((role) => (
                <div key={role.id} className="rounded-[24px] border border-[var(--color-border)] bg-white/72 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[var(--color-ink)]">{role.title}</h3>
                      <p className="mt-2 text-sm text-[var(--color-copy)]">
                        {role.track} track · {role.applicants} applicants · {role.matchAverage}% median match
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-2 text-sm font-bold text-[var(--color-brand)]">
                      Priority role
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.blockers.map((blocker) => (
                      <span key={blocker} className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-[var(--color-copy)]">
                        {blocker}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
              <MetricRing value={81} label="Median match" tone="warm" />
              <div>
                <h3 className="display-title text-2xl font-bold text-[var(--color-ink)]">Your funnel is signal-rich, not volume-heavy</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-copy)]">
                  That is a strong story in a competition demo because it shows the platform is helping recruiters focus instead of drown.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: ScanSearch, label: "Review speed", value: "Fast" },
                    { icon: Send, label: "Invites ready", value: "12" },
                    { icon: Clock3, label: "Median cycle", value: "2.4 days" }
                  ].map((item) => (
                    <div key={item.label} className="rounded-[20px] border border-[var(--color-border)] bg-white/75 p-4">
                      <item.icon size={18} className="text-[var(--color-brand)]" />
                      <p className="mt-3 text-sm font-medium text-[var(--color-copy)]">{item.label}</p>
                      <strong className="mt-1 block text-lg font-bold text-[var(--color-ink)]">{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.12}>
        <SectionHeading
          eyebrow="Top candidates"
          title="Profiles that are easiest to move forward today"
          copy="Each card foregrounds proof and readiness so the dashboard feels hiring-oriented instead of admin-oriented."
        />
        <div className="mt-8 grid gap-5 xl:grid-cols-3">
          {data.topCandidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.16}>
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <SurfaceCard>
            <SectionHeading eyebrow="Company lens" title="Operating principles the platform is highlighting" />
            <div className="mt-7 space-y-4">
              {data.pipelineMoments.map((item) => (
                <div key={item} className="flex gap-4 rounded-[20px] border border-[var(--color-border)] bg-white/74 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                    <Building2 size={18} />
                  </div>
                  <p className="text-sm leading-7 text-[var(--color-copy)]">{item}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard className="bg-[linear-gradient(135deg,rgba(255,255,255,0.84),rgba(210,245,239,0.72))]">
            <SectionHeading eyebrow="Hiring snapshot" title="What makes this company dashboard feel premium" />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                "Shortlist-first candidate tiles",
                "Role quality instead of applicant noise",
                "Fast visual read on match confidence",
                "A clear path from insight to invite"
              ].map((point) => (
                <div key={point} className="rounded-[22px] border border-[var(--color-border)] bg-white/80 p-5 text-sm font-semibold text-[var(--color-ink)]">
                  {point}
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>
    </div>
  );
}
