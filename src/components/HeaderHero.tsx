import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { MediaFrame } from './MediaFrame';
import { OWNER_NAME } from '../data/academyContent';

interface HeaderHeroProps {
  checklistDone: number;
  checklistTotal: number;
  quizzesPassed: number;
  totalQuizzes: number;
  savedDealsCount: number;
}

const NAV_LINKS = [
  { href: '#foundations', label: 'Foundations' },
  { href: '#guides', label: 'Guides' },
  { href: '#market-tools', label: 'Market Tools' },
  { href: '#quizzes', label: 'Quizzes' },
  { href: '#consultation', label: 'Consultation' },
];

export function HeaderHero({
  checklistDone,
  checklistTotal,
  quizzesPassed,
  totalQuizzes,
  savedDealsCount,
}: HeaderHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            Rajveer Rathore
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-slate-900 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-emerald-800 after:transition-transform hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#consultation"
              className="hidden rounded-md bg-emerald-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 md:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Book Consultation
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden focus-visible:outline-2 focus-visible:outline-emerald-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <section id="top" className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-xs font-medium tracking-wide text-slate-500">
                Real Estate Academy · Market Analysis · Created by {OWNER_NAME}
              </p>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
                Understand property before you deal in it.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 lg:text-[17px]">
                A practical study hub for beginners and property developers. Learn what real
                estate actually means, follow step-by-step safety guides, stress-test deals
                with live market calculators, and sharpen your judgment through interactive
                quizzes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#market-tools"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                >
                  Open Market Analyzer
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#quizzes"
                  className="border-b border-slate-400 pb-0.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-800 hover:text-emerald-900 whitespace-nowrap shrink-0"
                >
                  Take Readiness Quiz
                </a>
              </div>

              <p className="mt-8 text-xs leading-relaxed text-slate-500">
                Original educational frameworks, deal calculators, and study assets owned by{' '}
                <strong className="font-semibold text-slate-800">{OWNER_NAME}</strong> for
                informed property advisory and client acquisition.
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src="/src/assets/images/hero_modern_architecture_1798707739711.jpg"
                alt="Contemporary mixed-use limestone and glass residential development"
                caption="Balanced capital preservation, cash yield, and legal clarity"
                className="aspect-[16/10] w-full rounded-lg border border-slate-200 lg:h-full lg:aspect-auto"
              />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:mt-16 lg:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Study Modules</p>
              <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                4 Asset Classes
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Residential to Land &amp; REITs</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Due Diligence Progress</p>
              <p
                data-testid="hero-checklist-stat"
                className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums"
              >
                {checklistDone} / {checklistTotal}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Saved locally as you verify</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Quizzes Passed</p>
              <p
                data-testid="hero-quiz-stat"
                className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums"
              >
                {quizzesPassed} / {totalQuizzes}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Pass mark set at 70% accuracy</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Saved Deal Scenarios</p>
              <p
                data-testid="hero-deals-stat"
                className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums"
              >
                {savedDealsCount}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">Ready for side-by-side review</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
