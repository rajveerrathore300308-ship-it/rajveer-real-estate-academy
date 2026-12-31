import { useState } from 'react';
import { Check, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  DUE_DILIGENCE_CHECKLIST,
  RISK_PRINCIPLES,
  ROADMAP_STEPS,
} from '../data/academyContent';
import { MediaFrame } from './MediaFrame';

interface GuidesSectionProps {
  checklistState: Record<string, boolean>;
  onToggleChecklist: (id: string) => void;
  onResetChecklist: () => void;
}

type AudienceFilter = 'all' | 'beginner' | 'developer';

export function GuidesSection({
  checklistState,
  onToggleChecklist,
  onResetChecklist,
}: GuidesSectionProps) {
  const [audience, setAudience] = useState<AudienceFilter>('all');

  const visibleSteps = ROADMAP_STEPS.filter(
    (s) => audience === 'all' || s.audience === 'both' || s.audience === audience,
  );

  const visibleChecklist = DUE_DILIGENCE_CHECKLIST.filter(
    (item) =>
      audience === 'all' || item.audience === 'both' || item.audience === audience,
  );

  const completedVisible = visibleChecklist.filter(
    (item) => Boolean(checklistState[item.id]),
  ).length;
  const totalCompleted = DUE_DILIGENCE_CHECKLIST.filter(
    (item) => Boolean(checklistState[item.id]),
  ).length;
  const progressPct = Math.round(
    (completedVisible / Math.max(1, visibleChecklist.length)) * 100,
  );

  return (
    <section id="guides" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-900">
              02. Step-by-Step Investing &amp; Safety
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              How to invest safely and manage risk
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Switch tracks to focus your study plan on first-time property buying or
              full-cycle development underwriting.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter guide by track"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Tracks' },
                { id: 'beginner', label: 'Beginners' },
                { id: 'developer', label: 'Developers' },
              ] as const
            ).map((opt) => {
              const active = audience === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAudience(opt.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                    active
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Roadmap steps grid */}
        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleSteps.map((step) => (
            <article
              key={step.step}
              className="flex flex-col justify-between border-t border-slate-300 pt-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-semibold text-emerald-900 tabular-nums">
                    Step {step.step}
                  </span>
                  <span>
                    {step.audience === 'both'
                      ? 'Beginner & Developer'
                      : step.audience === 'beginner'
                        ? 'Beginner Focus'
                        : 'Developer Focus'}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.summary}
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed">
                <p className="text-slate-700">
                  <strong className="font-semibold text-emerald-900">Do this:</strong>{' '}
                  {step.actionTip}
                </p>
                <p className="text-slate-600">
                  <strong className="font-semibold text-slate-900">Avoid:</strong>{' '}
                  {step.pitfallToAvoid}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Risk management principles + Due diligence image split */}
        <div className="mt-16 grid items-stretch gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <MediaFrame
              src="/src/assets/images/guide_site_inspection_1798707742297.jpg"
              alt="Architectural blueprints, title verification folders, and scale ruler on studio desk"
              caption="Title clarity and conservative reserves precede every deal"
              className="aspect-[4/3] w-full rounded-lg border border-slate-200 lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-900">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Risk Management &amp; Diversification</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 sm:text-3xl">
              Four rules that prevent costly property mistakes
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {RISK_PRINCIPLES.map((rule) => (
                <div key={rule.title} className="border-t border-slate-200 pt-4">
                  <h4 className="text-sm font-semibold text-slate-900">{rule.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Due Diligence Checklist */}
        <div className="mt-16 rounded-lg border border-slate-200 bg-slate-50 p-6 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-slate-900">
                Interactive Due Diligence Checklist
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Check off each safeguard before committing earnest money. Progress saves
                automatically in your browser.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <p
                  data-testid="checklist-progress-text"
                  className="font-mono text-sm font-semibold text-slate-900 tabular-nums"
                >
                  {completedVisible}/{visibleChecklist.length} ({progressPct}%)
                </p>
                <p className="text-xs text-slate-500">
                  {totalCompleted} of {DUE_DILIGENCE_CHECKLIST.length} total verified
                </p>
              </div>
              <button
                type="button"
                onClick={onResetChecklist}
                disabled={totalCompleted === 0}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Due diligence checklist progress"
            className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="h-full bg-emerald-800 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {visibleChecklist.map((item) => {
              const checked = Boolean(checklistState[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition-colors ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklist(item.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-emerald-800 bg-emerald-800 text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </span>
                  <span className="text-sm leading-snug">
                    <span className="block text-[11px] font-medium text-slate-500">
                      {item.phase}
                    </span>
                    <span
                      className={`mt-0.5 block font-medium ${
                        checked ? 'text-emerald-950' : 'text-slate-800'
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
