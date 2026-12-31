import { useState } from 'react';
import { Scale } from 'lucide-react';
import { ASSET_CLASSES, BUNDLE_OF_RIGHTS } from '../data/academyContent';
import { MediaFrame } from './MediaFrame';

export function FoundationsSection() {
  const [selectedRightId, setSelectedRightId] = useState(BUNDLE_OF_RIGHTS[0].id);
  const [selectedAssetId, setSelectedAssetId] = useState(ASSET_CLASSES[0].id);

  const selectedRight =
    BUNDLE_OF_RIGHTS.find((r) => r.id === selectedRightId) ?? BUNDLE_OF_RIGHTS[0];
  const selectedAsset =
    ASSET_CLASSES.find((a) => a.id === selectedAssetId) ?? ASSET_CLASSES[0];

  return (
    <section
      id="foundations"
      className="border-b border-slate-200 bg-slate-50/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-emerald-900">
            01. Foundations &amp; Meaning
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            What real estate actually means
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            People often confuse real estate with just bricks and concrete. In law and
            finance, <strong className="font-semibold text-slate-900">real estate</strong> is
            physical land plus permanent improvements attached to it.{' '}
            <strong className="font-semibold text-slate-900">Real property</strong> adds the
            enforceable legal rights that turn land into a tradable, income-producing asset.
          </p>
        </div>

        {/* Three core distinctions row */}
        <div className="mt-10 grid gap-8 border-y border-slate-200 py-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Land &amp; Improvements
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Raw soil, subsurface minerals, air rights above the plot, and any permanent
              structures, roads, or utilities built on top of it.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Property Dealing vs. Investing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Dealing focuses on acquisition negotiation, arbitrage, and resale cycles.
              Investing compounds recurring rental yield and equity growth over years.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Real Estate Development
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Transforming land through zoning entitlements, engineering, and construction
              into higher-value residential, retail, or industrial supply.
            </p>
          </div>
        </div>

        {/* Interactive Bundle of Rights */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              The 5 Legal Rights Behind Every Title
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Select a right to see why it directly impacts property safety and resale value.
            </p>
            <div className="mt-5 flex flex-col divide-y divide-slate-200 border-y border-slate-200">
              {BUNDLE_OF_RIGHTS.map((right, index) => {
                const isActive = right.id === selectedRight.id;
                return (
                  <button
                    key={right.id}
                    type="button"
                    onClick={() => setSelectedRightId(right.id)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center justify-between px-3 py-3.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-800 ${
                      isActive
                        ? 'bg-emerald-900 font-semibold text-white'
                        : 'bg-transparent font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>
                      0{index + 1}. {right.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xs ${isActive ? 'text-emerald-200' : 'text-slate-400'}`}
                    >
                      {isActive ? 'Active' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-7 lg:p-8">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-900">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Bundle of Rights Detail</span>
            </div>
            <h4 className="mt-3 font-display text-2xl font-semibold text-slate-900">
              {selectedRight.title}
            </h4>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {selectedRight.shortDesc}
            </p>
            <div className="mt-6 rounded-md bg-slate-50 p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-900">
                Practical Dealing Check
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {selectedRight.example}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Asset Class Explorer */}
        <div className="mt-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-slate-900">
                Compare Core Asset Classes
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Understand typical yields, liquidity, and due diligence checkpoints before
                deploying capital.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Real estate asset classes"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
            >
              {ASSET_CLASSES.map((asset) => {
                const active = asset.id === selectedAsset.id;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedAssetId(asset.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {asset.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid items-stretch gap-8 rounded-lg border border-slate-200 bg-white p-6 lg:grid-cols-12 lg:p-8">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <h4 className="font-display text-2xl font-semibold text-slate-900">
                  {selectedAsset.name}
                </h4>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{selectedAsset.typicalYield}</span>
                  <span aria-hidden="true">·</span>
                  <span>Risk: {selectedAsset.riskProfile}</span>
                  <span aria-hidden="true">·</span>
                  <span>Horizon: {selectedAsset.horizon}</span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {selectedAsset.summary}
                </p>
              </div>

              <div className="mt-8 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-slate-900">Best Suited For</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {selectedAsset.idealFor}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">Mandatory Check</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {selectedAsset.keyCheck}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              {selectedAsset.image ? (
                <MediaFrame
                  src={selectedAsset.image}
                  alt={selectedAsset.name}
                  className="aspect-[4/3] w-full rounded-md border border-slate-200 lg:h-full lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col justify-between rounded-md border border-slate-200 bg-slate-900 p-6 text-white rr-watermark-dark">
                  <div>
                    <p className="text-xs font-medium text-emerald-300">
                      Liquid Public Market Access
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold">
                      Diversify without landlord friction
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Typical REITs distribute 80%–90% of net cash flows across dozens of
                      institutional offices, warehouses, and retail hubs.
                    </p>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 font-mono text-xs tabular-nums">
                    <div>
                      <p className="text-slate-400">Liquidity</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">Daily</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Min Ticket</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">Low</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Debt Cap</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">&lt; 40%</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
