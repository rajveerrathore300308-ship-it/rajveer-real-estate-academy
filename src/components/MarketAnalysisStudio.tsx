import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  OctagonAlert,
  Trash2,
} from 'lucide-react';
import {
  AllocationInput,
  analyzeDeal,
  analyzeDevelopment,
  analyzePortfolio,
  CurrencyCode,
  DealHealthStatus,
  DealInputs,
  DevelopmentInputs,
  formatCurrency,
  formatPercent,
} from '../utils/propertyMath';
import {
  DEAL_PRESETS,
  DEFAULT_DEVELOPMENT_INPUTS,
  OWNER_NAME,
} from '../data/academyContent';
import { SavedDeal } from '../utils/storage';

interface MarketAnalysisStudioProps {
  savedDeals: SavedDeal[];
  onSaveDeal: (deal: SavedDeal) => void;
  onDeleteDeal: (id: string) => void;
}

type ToolTab = 'deal' | 'portfolio' | 'developer';

function StatusIndicator({
  status,
  label,
}: {
  status: DealHealthStatus;
  label: string;
}) {
  if (status === 'healthy') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {label}
      </span>
    );
  }
  if (status === 'caution') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
      <OctagonAlert className="h-4 w-4" aria-hidden="true" />
      {label}
    </span>
  );
}

interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (value: number) => void;
}

function SliderControl({
  id,
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
}: SliderControlProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
        <label htmlFor={id} className="font-medium text-slate-700">
          {label}
        </label>
        <span className="font-mono font-semibold text-slate-900 tabular-nums">
          {displayValue}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="rr-slider"
      />
    </div>
  );
}

const SLICE_COLORS = [
  { key: 'residential' as const, label: 'Residential', color: '#065f46' },
  { key: 'commercial' as const, label: 'Commercial', color: '#0f766e' },
  { key: 'landDevelopment' as const, label: 'Land & Dev', color: '#334155' },
  { key: 'reits' as const, label: 'REITs', color: '#0284c7' },
  { key: 'cashReserve' as const, label: 'Cash Reserve', color: '#94a3b8' },
];

export function MarketAnalysisStudio({
  savedDeals,
  onSaveDeal,
  onDeleteDeal,
}: MarketAnalysisStudioProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('deal');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [dealInputs, setDealInputs] = useState<DealInputs>(DEAL_PRESETS[0].inputs.INR);
  const [savedNotice, setSavedNotice] = useState(false);

  const [allocation, setAllocation] = useState<AllocationInput>({
    residential: 35,
    commercial: 25,
    landDevelopment: 15,
    reits: 15,
    cashReserve: 10,
  });

  const [devInputs, setDevInputs] = useState<DevelopmentInputs>(
    DEFAULT_DEVELOPMENT_INPUTS.INR,
  );

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    if (nextCurrency === currency) return;
    setCurrency(nextCurrency);
    setDealInputs(DEAL_PRESETS[0].inputs[nextCurrency]);
    setDevInputs(DEFAULT_DEVELOPMENT_INPUTS[nextCurrency]);
  };

  const dealResult = useMemo(() => analyzeDeal(dealInputs), [dealInputs]);
  const portfolioResult = useMemo(() => analyzePortfolio(allocation), [allocation]);
  const devResult = useMemo(() => analyzeDevelopment(devInputs), [devInputs]);

  const handleSaveCurrentDeal = () => {
    const entry: SavedDeal = {
      id: `deal-${Date.now()}`,
      savedAt: new Date().toLocaleDateString(),
      currency,
      inputs: { ...dealInputs },
      capRatePct: dealResult.capRatePct,
      monthlyCashFlow: dealResult.monthlyCashFlow,
      dscr: dealResult.dscr,
      healthLabel: dealResult.healthLabel,
    };
    onSaveDeal(entry);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  // Price bounds depend on currency
  const priceMax = currency === 'INR' ? 40000000 : 1500000;
  const priceStep = currency === 'INR' ? 250000 : 10000;
  const rentMax = currency === 'INR' ? 300000 : 12000;
  const rentStep = currency === 'INR' ? 2000 : 100;

  // 5-Year SVG bar scaling
  const maxWealth = Math.max(
    1,
    ...dealResult.projection5Yr.map((y) => Math.max(y.equity, y.totalWealth)),
  );

  // Portfolio SVG donut segments
  const donutSegments = useMemo(() => {
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return SLICE_COLORS.map((item) => {
      const pct = portfolioResult.normalized[item.key];
      const length = (pct / 100) * circumference;
      const seg = { ...item, pct, length, offset, circumference };
      offset += length;
      return seg;
    });
  }, [portfolioResult]);

  return (
    <section
      id="market-tools"
      className="border-b border-slate-200 bg-slate-50 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-900">
              03. Market Analysis Studio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Test every deal before committing capital
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Interactive underwriting tools for beginners and developers. Adjust real
              parameters to inspect cash flow, risk buffers, diversification balance, and
              development margins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Market analysis tools"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/80 p-1"
            >
              {(
                [
                  { id: 'deal', label: 'Deal Analyzer' },
                  { id: 'portfolio', label: 'Diversification' },
                  { id: 'developer', label: 'Dev Feasibility' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Currency selector"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              {(['INR', 'USD'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={currency === code}
                  onClick={() => handleCurrencyChange(code)}
                  className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    currency === code
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {code === 'INR' ? 'INR ₹' : 'USD $'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DEAL ANALYZER TAB */}
        {activeTab === 'deal' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Control Deck */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Deal Parameters
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {DEAL_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setDealInputs(preset.inputs[currency])}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-700 hover:text-emerald-900 whitespace-nowrap shrink-0"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <label
                    htmlFor="deal-name"
                    className="mb-1.5 block text-xs font-medium text-slate-700"
                  >
                    Scenario Name
                  </label>
                  <input
                    id="deal-name"
                    type="text"
                    value={dealInputs.name}
                    onChange={(e) =>
                      setDealInputs((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                  />
                </div>

                <SliderControl
                  id="purchase-price"
                  label="Purchase Price"
                  value={dealInputs.purchasePrice}
                  min={currency === 'INR' ? 1500000 : 80000}
                  max={priceMax}
                  step={priceStep}
                  displayValue={formatCurrency(dealInputs.purchasePrice, currency, true)}
                  onChange={(v) => setDealInputs((p) => ({ ...p, purchasePrice: v }))}
                />

                <SliderControl
                  id="down-payment"
                  label="Down Payment"
                  value={dealInputs.downPaymentPct}
                  min={10}
                  max={80}
                  step={1}
                  displayValue={`${dealInputs.downPaymentPct}% (${formatCurrency(
                    dealResult.downPaymentAmount,
                    currency,
                    true,
                  )})`}
                  onChange={(v) => setDealInputs((p) => ({ ...p, downPaymentPct: v }))}
                />

                <div className="grid grid-cols-2 gap-4">
                  <SliderControl
                    id="interest-rate"
                    label="Loan Rate"
                    value={dealInputs.interestRatePct}
                    min={4}
                    max={14}
                    step={0.1}
                    displayValue={`${dealInputs.interestRatePct.toFixed(1)}%`}
                    onChange={(v) => setDealInputs((p) => ({ ...p, interestRatePct: v }))}
                  />
                  <SliderControl
                    id="loan-term"
                    label="Loan Term"
                    value={dealInputs.loanTermYears}
                    min={5}
                    max={30}
                    step={1}
                    displayValue={`${dealInputs.loanTermYears} yrs`}
                    onChange={(v) => setDealInputs((p) => ({ ...p, loanTermYears: v }))}
                  />
                </div>

                <SliderControl
                  id="monthly-rent"
                  label="Expected Monthly Rent"
                  value={dealInputs.monthlyRent}
                  min={currency === 'INR' ? 8000 : 500}
                  max={rentMax}
                  step={rentStep}
                  displayValue={formatCurrency(dealInputs.monthlyRent, currency)}
                  onChange={(v) => setDealInputs((p) => ({ ...p, monthlyRent: v }))}
                />

                <div className="grid grid-cols-2 gap-4">
                  <SliderControl
                    id="vacancy"
                    label="Vacancy Allowance"
                    value={dealInputs.vacancyPct}
                    min={0}
                    max={25}
                    step={1}
                    displayValue={`${dealInputs.vacancyPct}%`}
                    onChange={(v) => setDealInputs((p) => ({ ...p, vacancyPct: v }))}
                  />
                  <SliderControl
                    id="opex"
                    label="Operating Expenses"
                    value={dealInputs.operatingExpensePct}
                    min={5}
                    max={50}
                    step={1}
                    displayValue={`${dealInputs.operatingExpensePct}%`}
                    onChange={(v) =>
                      setDealInputs((p) => ({ ...p, operatingExpensePct: v }))
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <SliderControl
                    id="closing-costs"
                    label="Closing / Duty"
                    value={dealInputs.closingCostsPct}
                    min={1}
                    max={12}
                    step={0.5}
                    displayValue={`${dealInputs.closingCostsPct.toFixed(1)}%`}
                    onChange={(v) => setDealInputs((p) => ({ ...p, closingCostsPct: v }))}
                  />
                  <SliderControl
                    id="appreciation"
                    label="Annual Growth"
                    value={dealInputs.annualAppreciationPct}
                    min={-2}
                    max={12}
                    step={0.5}
                    displayValue={`${dealInputs.annualAppreciationPct.toFixed(1)}%`}
                    onChange={(v) =>
                      setDealInputs((p) => ({ ...p, annualAppreciationPct: v }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* Live Stage / Results */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <StatusIndicator
                      status={dealResult.healthStatus}
                      label={dealResult.healthLabel}
                    />
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-slate-900">
                      {dealInputs.name || 'Untitled Deal Scenario'}
                    </h3>
                    <p className="mt-1 max-w-xl text-sm text-slate-600">
                      {dealResult.healthSummary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveCurrentDeal}
                    className="inline-flex items-center gap-1.5 self-start rounded-md bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                  >
                    <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    {savedNotice ? 'Scenario Saved' : 'Save Deal'}
                  </button>
                </div>

                {/* Primary Metrics */}
                <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Monthly Cash Flow</p>
                    <p
                      data-testid="metric-cash-flow"
                      className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                        dealResult.monthlyCashFlow >= 0
                          ? 'text-emerald-900'
                          : 'text-red-700'
                      }`}
                    >
                      {formatCurrency(dealResult.monthlyCashFlow, currency)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Cap Rate</p>
                    <p
                      data-testid="metric-cap-rate"
                      className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums"
                    >
                      {formatPercent(dealResult.capRatePct)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Cash-on-Cash</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                      {formatPercent(dealResult.cashOnCashPct)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">DSCR</p>
                    <p
                      data-testid="metric-dscr"
                      className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums"
                    >
                      {Number.isFinite(dealResult.dscr)
                        ? `${dealResult.dscr.toFixed(2)}x`
                        : 'No Debt'}
                    </p>
                  </div>
                </div>

                {/* Breakdown line items */}
                <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 text-xs sm:grid-cols-3">
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Total Cash Required</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums sm:mt-1 sm:block sm:text-sm">
                      {formatCurrency(dealResult.totalCashInvested, currency, true)}
                    </span>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Monthly Mortgage (EMI)</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums sm:mt-1 sm:block sm:text-sm">
                      {formatCurrency(dealResult.monthlyMortgage, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between sm:block">
                    <span className="text-slate-500">Break-Even Occupancy</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums sm:mt-1 sm:block sm:text-sm">
                      {formatPercent(dealResult.breakEvenOccupancyPct, 0)}
                    </span>
                  </div>
                </div>
              </div>

              {/* 5-Year Wealth Projection SVG Chart */}
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg font-semibold text-slate-900">
                      5-Year Equity &amp; Total Wealth Projection
                    </h4>
                    <p className="text-xs text-slate-500">
                      Assumes 2.5% annual rent escalation · Owned analysis framework by{' '}
                      {OWNER_NAME}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="text-xs text-slate-500">Projected 5-Yr Profit</p>
                    <p className="font-mono text-base font-semibold text-emerald-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(dealResult.fiveYearTotalProfit, currency, true)} (
                      {formatPercent(dealResult.fiveYearTotalRoiPct, 0)} ROI)
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-5 gap-3 sm:gap-5">
                  {dealResult.projection5Yr.map((yr) => {
                    const equityHeightPct = Math.max(
                      8,
                      Math.round((Math.max(0, yr.equity) / maxWealth) * 100),
                    );
                    return (
                      <div key={yr.year} className="flex flex-col items-center">
                        <div className="flex h-36 w-full items-end justify-center rounded-t bg-slate-100 px-1.5 pt-2">
                          <div
                            style={{ height: `${equityHeightPct}%` }}
                            className="w-full max-w-[44px] rounded-t bg-emerald-800 transition-all duration-300"
                            title={`Year ${yr.year} Total Equity: ${formatCurrency(
                              yr.equity,
                              currency,
                            )}`}
                          />
                        </div>
                        <p className="mt-2 font-mono text-[11px] font-semibold text-slate-900 tabular-nums">
                          {formatCurrency(yr.equity, currency, true)}
                        </p>
                        <p className="text-[11px] text-slate-500">Year {yr.year}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Saved Deals Comparison */}
              {savedDeals.length > 0 && (
                <div className="rounded-lg border border-slate-200 bg-white p-6">
                  <h4 className="font-display text-lg font-semibold text-slate-900">
                    Saved Scenarios ({savedDeals.length})
                  </h4>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="pb-2.5 font-medium">Scenario</th>
                          <th className="pb-2.5 font-medium">Price</th>
                          <th className="pb-2.5 font-medium">Cap Rate</th>
                          <th className="pb-2.5 font-medium">Cash Flow/mo</th>
                          <th className="pb-2.5 font-medium">Status</th>
                          <th className="pb-2.5 text-right font-medium">Remove</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {savedDeals.map((d) => (
                          <tr key={d.id}>
                            <td className="py-3 font-medium text-slate-900">
                              {d.inputs.name}
                            </td>
                            <td className="py-3 font-mono tabular-nums text-slate-700">
                              {formatCurrency(d.inputs.purchasePrice, d.currency, true)}
                            </td>
                            <td className="py-3 font-mono tabular-nums text-slate-700">
                              {formatPercent(d.capRatePct)}
                            </td>
                            <td
                              className={`py-3 font-mono tabular-nums font-semibold ${
                                d.monthlyCashFlow >= 0
                                  ? 'text-emerald-900'
                                  : 'text-red-700'
                              }`}
                            >
                              {formatCurrency(d.monthlyCashFlow, d.currency)}
                            </td>
                            <td className="py-3 text-slate-600">{d.healthLabel}</td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                aria-label={`Delete saved deal ${d.inputs.name}`}
                                onClick={() => onDeleteDeal(d.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded text-slate-500 hover:bg-red-50 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PORTFOLIO DIVERSIFICATION TAB */}
        {activeTab === 'portfolio' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Adjust Capital Weights
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Values automatically normalize to 100% so you can test any mix.
              </p>

              <div className="mt-6 space-y-5">
                {SLICE_COLORS.map((item) => (
                  <SliderControl
                    key={item.key}
                    id={`alloc-${item.key}`}
                    label={item.label}
                    value={allocation[item.key]}
                    min={0}
                    max={100}
                    step={5}
                    displayValue={`${Math.round(portfolioResult.normalized[item.key])}%`}
                    onChange={(v) =>
                      setAllocation((prev) => ({ ...prev, [item.key]: v }))
                    }
                  />
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setAllocation({
                      residential: 40,
                      commercial: 15,
                      landDevelopment: 0,
                      reits: 25,
                      cashReserve: 20,
                    })
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-700"
                >
                  Conservative Preset
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAllocation({
                      residential: 25,
                      commercial: 30,
                      landDevelopment: 25,
                      reits: 10,
                      cashReserve: 10,
                    })
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-700"
                >
                  Developer Growth
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-7 lg:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <p className="text-xs font-medium text-emerald-900">
                    Portfolio Profile: {portfolioResult.riskTier}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                    Diversification Grade: {portfolioResult.diversificationGrade}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Illustrative Total Return</p>
                  <p className="font-mono text-2xl font-semibold text-emerald-900 tabular-nums">
                    {formatPercent(portfolioResult.totalAnnualReturnPct)} / yr
                  </p>
                </div>
              </div>

              <div className="mt-8 grid items-center gap-8 md:grid-cols-12">
                <div className="flex justify-center md:col-span-5">
                  <svg
                    viewBox="0 0 180 180"
                    className="h-48 w-48"
                    role="img"
                    aria-label="Normalized real estate portfolio allocation chart"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="64"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="22"
                    />
                    {donutSegments.map((seg) => (
                      <circle
                        key={seg.key}
                        cx="90"
                        cy="90"
                        r="64"
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="22"
                        strokeDasharray={`${seg.length} ${seg.circumference - seg.length}`}
                        strokeDashoffset={-seg.offset}
                        transform="rotate(-90 90 90)"
                      />
                    ))}
                    <text
                      x="90"
                      y="86"
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] font-medium"
                    >
                      Liquidity
                    </text>
                    <text
                      x="90"
                      y="104"
                      textAnchor="middle"
                      className="fill-slate-900 font-mono text-lg font-semibold"
                    >
                      {portfolioResult.liquidityScore.toFixed(1)}/10
                    </text>
                  </svg>
                </div>

                <div className="space-y-4 md:col-span-7">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Avg. Income Yield</p>
                      <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        {formatPercent(portfolioResult.expectedYieldPct)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Avg. Growth Rate</p>
                      <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        {formatPercent(portfolioResult.expectedAppreciationPct)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Volatility Index</p>
                      <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        {portfolioResult.volatilityScore.toFixed(1)} / 10
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Largest Single Bucket</p>
                      <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                        {formatPercent(portfolioResult.largestSlicePct, 0)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {SLICE_COLORS.map((s) => (
                        <li key={s.key} className="flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-sm"
                              style={{ backgroundColor: s.color }}
                              aria-hidden="true"
                            />
                            {s.label}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatPercent(portfolioResult.normalized[s.key], 0)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <strong className="font-semibold text-slate-900">Allocation Note:</strong>{' '}
                {portfolioResult.advice}
              </div>
            </div>
          </div>
        )}

        {/* DEVELOPER FEASIBILITY TAB */}
        {activeTab === 'developer' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Development Budget Inputs
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Estimate total cost, break-even pricing, and developer profit margin.
              </p>

              <div className="mt-5 space-y-5">
                <SliderControl
                  id="dev-land"
                  label="Land Acquisition Cost"
                  value={devInputs.landCost}
                  min={currency === 'INR' ? 2000000 : 100000}
                  max={currency === 'INR' ? 80000000 : 2500000}
                  step={currency === 'INR' ? 500000 : 25000}
                  displayValue={formatCurrency(devInputs.landCost, currency, true)}
                  onChange={(v) => setDevInputs((p) => ({ ...p, landCost: v }))}
                />
                <SliderControl
                  id="dev-area"
                  label="Saleable / Buildable Area"
                  value={devInputs.buildableSqFt}
                  min={2000}
                  max={40000}
                  step={500}
                  displayValue={`${devInputs.buildableSqFt.toLocaleString()} sq ft`}
                  onChange={(v) => setDevInputs((p) => ({ ...p, buildableSqFt: v }))}
                />
                <SliderControl
                  id="dev-hard"
                  label="Construction Cost / sq ft"
                  value={devInputs.constructionCostPerSqFt}
                  min={currency === 'INR' ? 1200 : 90}
                  max={currency === 'INR' ? 5500 : 400}
                  step={currency === 'INR' ? 100 : 5}
                  displayValue={formatCurrency(devInputs.constructionCostPerSqFt, currency)}
                  onChange={(v) =>
                    setDevInputs((p) => ({ ...p, constructionCostPerSqFt: v }))
                  }
                />
                <SliderControl
                  id="dev-sale"
                  label="Target Sale Price / sq ft"
                  value={devInputs.salePricePerSqFt}
                  min={currency === 'INR' ? 2500 : 150}
                  max={currency === 'INR' ? 15000 : 750}
                  step={currency === 'INR' ? 100 : 5}
                  displayValue={formatCurrency(devInputs.salePricePerSqFt, currency)}
                  onChange={(v) => setDevInputs((p) => ({ ...p, salePricePerSqFt: v }))}
                />
                <div className="grid grid-cols-2 gap-4">
                  <SliderControl
                    id="dev-soft"
                    label="Soft Costs & Permits"
                    value={devInputs.softCostsPct}
                    min={5}
                    max={25}
                    step={1}
                    displayValue={`${devInputs.softCostsPct}%`}
                    onChange={(v) => setDevInputs((p) => ({ ...p, softCostsPct: v }))}
                  />
                  <SliderControl
                    id="dev-contingency"
                    label="Contingency Buffer"
                    value={devInputs.contingencyPct}
                    min={0}
                    max={20}
                    step={1}
                    displayValue={`${devInputs.contingencyPct}%`}
                    onChange={(v) => setDevInputs((p) => ({ ...p, contingencyPct: v }))}
                  />
                </div>
                <SliderControl
                  id="dev-duration"
                  label="Project Duration"
                  value={devInputs.durationMonths}
                  min={6}
                  max={48}
                  step={2}
                  displayValue={`${devInputs.durationMonths} months`}
                  onChange={(v) => setDevInputs((p) => ({ ...p, durationMonths: v }))}
                />
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white p-6 lg:p-8">
                <StatusIndicator
                  status={devResult.feasibilityStatus}
                  label={devResult.feasibilityLabel}
                />
                <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">
                  Projected Margin &amp; Cost Structure
                </h3>

                <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-slate-500">Gross Dev Value (GDV)</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(devResult.grossDevelopmentValue, currency, true)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Total Project Cost</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(devResult.totalDevelopmentCost, currency, true)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Net Developer Profit</p>
                    <p
                      className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                        devResult.netProfit >= 0 ? 'text-emerald-900' : 'text-red-700'
                      }`}
                    >
                      {formatCurrency(devResult.netProfit, currency, true)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Margin on Cost</p>
                    <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums">
                      {formatPercent(devResult.marginOnCostPct)}
                    </p>
                  </div>
                </div>

                {/* Stacked cost bar */}
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="mb-2 text-xs font-semibold text-slate-700">
                    All-In Cost Allocation
                  </p>
                  <div className="flex h-6 w-full overflow-hidden rounded-md bg-slate-100">
                    {[
                      {
                        label: 'Land',
                        val: devInputs.landCost,
                        color: 'bg-slate-800',
                      },
                      {
                        label: 'Hard Cost',
                        val: devResult.hardConstructionCost,
                        color: 'bg-emerald-800',
                      },
                      {
                        label: 'Soft Cost',
                        val: devResult.softCosts,
                        color: 'bg-teal-600',
                      },
                      {
                        label: 'Contingency',
                        val: devResult.contingencyCost,
                        color: 'bg-amber-600',
                      },
                    ].map((seg) => {
                      const pct =
                        devResult.totalDevelopmentCost > 0
                          ? (seg.val / devResult.totalDevelopmentCost) * 100
                          : 0;
                      return (
                        <div
                          key={seg.label}
                          style={{ width: `${pct}%` }}
                          className={seg.color}
                          title={`${seg.label}: ${formatCurrency(seg.val, currency, true)} (${pct.toFixed(1)}%)`}
                        />
                      );
                    })}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
                    <div>
                      <p className="text-slate-500">Hard Construction</p>
                      <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                        {formatCurrency(devResult.hardConstructionCost, currency, true)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Soft Costs</p>
                      <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                        {formatCurrency(devResult.softCosts, currency, true)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Contingency</p>
                      <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                        {formatCurrency(devResult.contingencyCost, currency, true)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Break-Even / sq ft</p>
                      <p className="mt-0.5 font-mono font-semibold text-emerald-900 tabular-nums">
                        {formatCurrency(devResult.breakEvenSalePricePerSqFt, currency)}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-600">
                  Annualized project return (unlevered):{' '}
                  <strong className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatPercent(devResult.annualizedReturnPct)}
                  </strong>
                  . Institutional developers typically target at least 18%–22% margin on cost
                  to absorb market slowdowns.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
