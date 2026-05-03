import { ArrowRight, CalendarRange, Flame, Rocket, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { DashboardHero } from "../components/DashboardHero";
import { ErrorState } from "../components/ErrorState";
import { JobCard } from "../components/JobCard";
import { LoadingState } from "../components/LoadingState";
import { MetricRing } from "../components/MetricRing";
import { SectionHeading } from "../components/SectionHeading";
import { StatCard } from "../components/StatCard";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function StudentDashboardPage() {
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getStudentDashboard);

  if (isLoading) {
    return <LoadingState title="Loading student cockpit" copy="Pulling profile momentum, recommended jobs, and growth signals." />;
  }

  if (error) {
    return <ErrorState onRetry={reload} />;
  }

  return (
    <div className="space-y-6">
      <AnimatedSection>
        <DashboardHero
          eyebrow={data.student.role}
          title={`Welcome back, ${data.student.name.split(" ")[0]}`}
          copy={data.student.headline}
          badges={data.student.badges}
          action={{
            title: `Your next unlock is ${data.student.focusArea}`,
            copy: "Sharpening this one lane is likely to improve both match quality and recruiter confidence.",
            meta: `+${data.student.matchLift}% match lift available`
          }}
        />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.student.stats.map((item) => (
            <StatCard key={item.label} label={item.label} value={item.value} change={item.change} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.08}>
        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <SurfaceCard>
            <SectionHeading
              eyebrow="Career momentum"
              title="Your weekly sprint plan"
              copy="Three tight moves designed to raise readiness, confidence, and application quality."
            />
            <div className="mt-8 space-y-4">
              {data.student.weeklyPlan.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-[22px] border border-[var(--color-border)] bg-white/72 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-brand-soft)] text-sm font-bold text-[var(--color-brand)]">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-[var(--color-ink)]">{step}</p>
                    <p className="mt-1 text-sm text-[var(--color-copy)]">Focused work beats broad busywork in the demo and in the real funnel.</p>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
              <MetricRing value={data.student.readinessScore} label="Readiness" />
              <div>
                <h3 className="display-title text-2xl font-bold text-[var(--color-ink)]">You are firmly in the shortlist zone</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-copy)]">
                  Recruiters can already see strong evidence of fit. A stronger SQL automation story will make the profile feel complete.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Flame, label: "Momentum", value: `+${data.student.matchLift}%` },
                    { icon: CalendarRange, label: "This week", value: "3 actions" },
                    { icon: ShieldCheck, label: "Visibility", value: "High" }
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

      <AnimatedSection delay={0.1}>
        <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <SurfaceCard>
            <SectionHeading eyebrow="Strengths" title="Where your profile already feels strong" />
            <div className="mt-7 space-y-4">
              {data.student.skillStrengths.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-sm font-semibold text-[var(--color-ink)]">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-[#e6ecef]">
                    <div className="h-3 rounded-full bg-[var(--color-brand)]" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionHeading eyebrow="Skill gaps" title="What moves the needle fastest" />
            <div className="mt-7 space-y-4">
              {data.student.skillGaps.map((skill) => (
                <div key={skill.name} className="rounded-[22px] border border-[var(--color-border)] bg-white/76 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-[var(--color-ink)]">{skill.name}</h3>
                      <p className="text-sm text-[var(--color-copy)]">{skill.payoff}</p>
                    </div>
                    <span className="rounded-full bg-[#fff0e8] px-3 py-2 text-sm font-bold text-[var(--color-warm)]">
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.14}>
        <SectionHeading
          eyebrow="Recommended jobs"
          title="Opportunities that feel aligned right now"
          copy="The matching engine balances readiness, role requirements, and portfolio signals."
        />
        <div className="mt-8 grid gap-5 xl:grid-cols-3">
          {data.recommendedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.18}>
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <SurfaceCard>
            <SectionHeading eyebrow="Signals" title="Activity that makes your profile more believable" />
            <div className="mt-7 space-y-4">
              {data.student.activity.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-[20px] border border-[var(--color-border)] bg-white/74 px-4 py-4">
                  <span className="text-sm font-medium text-[var(--color-copy)]">{item.label}</span>
                  <strong className="text-lg font-bold text-[var(--color-ink)]">{item.value}</strong>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionHeading eyebrow="Trajectory" title="Readiness growth over the last four months" />
            <div className="mt-8 flex h-[280px] items-end gap-4">
              {data.timeline.map((point) => (
                <div key={point.month} className="flex flex-1 flex-col items-center gap-3">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-[20px] bg-[linear-gradient(180deg,#30a89a,#0f766e)]"
                      style={{ height: `${point.score}%` }}
                    />
                  </div>
                  <div className="text-center">
                    <strong className="block text-sm font-bold text-[var(--color-ink)]">{point.score}%</strong>
                    <span className="text-xs uppercase tracking-[0.12em] text-[var(--color-copy)]">{point.month}</span>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-ink)]">
              Open full growth view
              <ArrowRight size={16} />
            </button>
          </SurfaceCard>
        </div>
      </AnimatedSection>
    </div>
  );
}
