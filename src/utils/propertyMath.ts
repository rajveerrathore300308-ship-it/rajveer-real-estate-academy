export type CurrencyCode = 'INR' | 'USD';

export interface DealInputs {
  name: string;
  purchasePrice: number;
  downPaymentPct: number;
  interestRatePct: number;
  loanTermYears: number;
  closingCostsPct: number;
  monthlyRent: number;
  vacancyPct: number;
  operatingExpensePct: number;
  annualAppreciationPct: number;
}

export interface ProjectionYear {
  year: number;
  propertyValue: number;
  remainingLoan: number;
  equity: number;
  annualCashFlow: number;
  cumulativeCashFlow: number;
  totalWealth: number;
}

export type DealHealthStatus = 'healthy' | 'caution' | 'high-risk';

export interface DealAnalysis {
  downPaymentAmount: number;
  closingCostsAmount: number;
  totalCashInvested: number;
  loanAmount: number;
  monthlyMortgage: number;
  annualDebtService: number;
  grossAnnualRent: number;
  effectiveGrossIncome: number;
  annualOperatingExpenses: number;
  netOperatingIncome: number;
  monthlyCashFlow: number;
  annualCashFlow: number;
  grossRentalYieldPct: number;
  capRatePct: number;
  cashOnCashPct: number;
  dscr: number;
  breakEvenOccupancyPct: number;
  healthStatus: DealHealthStatus;
  healthLabel: string;
  healthSummary: string;
  projection5Yr: ProjectionYear[];
  fiveYearTotalProfit: number;
  fiveYearTotalRoiPct: number;
}

export interface AllocationInput {
  residential: number;
  commercial: number;
  landDevelopment: number;
  reits: number;
  cashReserve: number;
}

export interface PortfolioMetrics {
  normalized: AllocationInput;
  expectedYieldPct: number;
  expectedAppreciationPct: number;
  totalAnnualReturnPct: number;
  volatilityScore: number;
  liquidityScore: number;
  riskTier: 'Conservative' | 'Balanced' | 'Growth' | 'Aggressive';
  largestSlicePct: number;
  diversificationGrade: 'Strong' | 'Moderate' | 'Concentrated';
  advice: string;
}

export interface DevelopmentInputs {
  landCost: number;
  buildableSqFt: number;
  constructionCostPerSqFt: number;
  softCostsPct: number;
  contingencyPct: number;
  salePricePerSqFt: number;
  durationMonths: number;
}

export interface DevelopmentAnalysis {
  hardConstructionCost: number;
  softCosts: number;
  contingencyCost: number;
  totalDevelopmentCost: number;
  grossDevelopmentValue: number;
  netProfit: number;
  marginOnCostPct: number;
  marginOnGdvPct: number;
  costPerSqFtAllIn: number;
  breakEvenSalePricePerSqFt: number;
  annualizedReturnPct: number;
  feasibilityStatus: DealHealthStatus;
  feasibilityLabel: string;
}

export function calculateMonthlyMortgage(
  principal: number,
  annualRatePct: number,
  termYears: number,
): number {
  if (principal <= 0 || termYears <= 0) return 0;
  const totalPayments = termYears * 12;
  if (annualRatePct <= 0) return principal / totalPayments;
  const monthlyRate = annualRatePct / 100 / 12;
  const factor = Math.pow(1 + monthlyRate, totalPayments);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

export function calculateRemainingBalance(
  principal: number,
  annualRatePct: number,
  termYears: number,
  monthsElapsed: number,
): number {
  if (principal <= 0 || termYears <= 0) return 0;
  const totalPayments = termYears * 12;
  if (monthsElapsed >= totalPayments) return 0;
  if (annualRatePct <= 0) {
    return Math.max(0, principal * (1 - monthsElapsed / totalPayments));
  }
  const monthlyRate = annualRatePct / 100 / 12;
  const factorTotal = Math.pow(1 + monthlyRate, totalPayments);
  const factorElapsed = Math.pow(1 + monthlyRate, monthsElapsed);
  return Math.max(
    0,
    principal * ((factorTotal - factorElapsed) / (factorTotal - 1)),
  );
}

export function analyzeDeal(inputs: DealInputs): DealAnalysis {
  const purchasePrice = Math.max(0, inputs.purchasePrice);
  const downPaymentPct = Math.min(100, Math.max(0, inputs.downPaymentPct));
  const closingCostsPct = Math.max(0, inputs.closingCostsPct);
  const vacancyPct = Math.min(100, Math.max(0, inputs.vacancyPct));
  const opExPct = Math.min(100, Math.max(0, inputs.operatingExpensePct));
  const appreciationPct = inputs.annualAppreciationPct;

  const downPaymentAmount = purchasePrice * (downPaymentPct / 100);
  const closingCostsAmount = purchasePrice * (closingCostsPct / 100);
  const totalCashInvested = downPaymentAmount + closingCostsAmount;
  const loanAmount = Math.max(0, purchasePrice - downPaymentAmount);

  const monthlyMortgage = calculateMonthlyMortgage(
    loanAmount,
    inputs.interestRatePct,
    inputs.loanTermYears,
  );
  const annualDebtService = monthlyMortgage * 12;

  const grossAnnualRent = Math.max(0, inputs.monthlyRent) * 12;
  const effectiveGrossIncome = grossAnnualRent * (1 - vacancyPct / 100);
  const annualOperatingExpenses = effectiveGrossIncome * (opExPct / 100);
  const netOperatingIncome = effectiveGrossIncome - annualOperatingExpenses;

  const annualCashFlow = netOperatingIncome - annualDebtService;
  const monthlyCashFlow = annualCashFlow / 12;

  const grossRentalYieldPct =
    purchasePrice > 0 ? (grossAnnualRent / purchasePrice) * 100 : 0;
  const capRatePct =
    purchasePrice > 0 ? (netOperatingIncome / purchasePrice) * 100 : 0;
  const cashOnCashPct =
    totalCashInvested > 0 ? (annualCashFlow / totalCashInvested) * 100 : 0;
  const dscr =
    annualDebtService > 0 ? netOperatingIncome / annualDebtService : Infinity;

  const breakEvenOccupancyPct =
    grossAnnualRent > 0
      ? ((annualOperatingExpenses + annualDebtService) / grossAnnualRent) * 100
      : 100;

  let healthStatus: DealHealthStatus = 'healthy';
  let healthLabel = 'Healthy Cash Flow';
  let healthSummary =
    'Rental income comfortably covers expenses and debt service with buffer against vacancies.';

  if (annualCashFlow < 0 || (Number.isFinite(dscr) && dscr < 1.0)) {
    healthStatus = 'high-risk';
    healthLabel = 'High Risk';
    healthSummary =
      'Property runs negative cash flow. Increase down payment, negotiate price down, or verify higher rent.';
  } else if (
    capRatePct < 4.5 ||
    (Number.isFinite(dscr) && dscr < 1.2) ||
    cashOnCashPct < 3.5
  ) {
    healthStatus = 'caution';
    healthLabel = 'Moderate Margin';
    healthSummary =
      'Positive but thin buffer. Unexpected repairs, rate hikes, or extra vacancy could erase returns.';
  }

  const projection5Yr: ProjectionYear[] = [];
  let cumulativeCashFlow = 0;
  for (let year = 1; year <= 5; year += 1) {
    const propertyValue = purchasePrice * Math.pow(1 + appreciationPct / 100, year);
    const remainingLoan = calculateRemainingBalance(
      loanAmount,
      inputs.interestRatePct,
      inputs.loanTermYears,
      year * 12,
    );
    const equity = propertyValue - remainingLoan;
    // Assume modest 2.5% annual rent growth offset slightly by expense growth
    const yearAnnualCashFlow = annualCashFlow * Math.pow(1.025, year - 1);
    cumulativeCashFlow += yearAnnualCashFlow;
    projection5Yr.push({
      year,
      propertyValue,
      remainingLoan,
      equity,
      annualCashFlow: yearAnnualCashFlow,
      cumulativeCashFlow,
      totalWealth: equity + cumulativeCashFlow,
    });
  }

  const lastYear = projection5Yr[projection5Yr.length - 1];
  const fiveYearTotalProfit = lastYear.totalWealth - totalCashInvested;
  const fiveYearTotalRoiPct =
    totalCashInvested > 0 ? (fiveYearTotalProfit / totalCashInvested) * 100 : 0;

  return {
    downPaymentAmount,
    closingCostsAmount,
    totalCashInvested,
    loanAmount,
    monthlyMortgage,
    annualDebtService,
    grossAnnualRent,
    effectiveGrossIncome,
    annualOperatingExpenses,
    netOperatingIncome,
    monthlyCashFlow,
    annualCashFlow,
    grossRentalYieldPct,
    capRatePct,
    cashOnCashPct,
    dscr,
    breakEvenOccupancyPct,
    healthStatus,
    healthLabel,
    healthSummary,
    projection5Yr,
    fiveYearTotalProfit,
    fiveYearTotalRoiPct,
  };
}

// Reference asset assumptions (illustrative educational benchmarks)
const ASSET_BENCHMARKS = {
  residential: { yieldPct: 3.6, appreciationPct: 6.2, volatility: 4.5, liquidity: 5.5 },
  commercial: { yieldPct: 7.4, appreciationPct: 4.8, volatility: 6.0, liquidity: 4.0 },
  landDevelopment: { yieldPct: 0.4, appreciationPct: 10.5, volatility: 8.8, liquidity: 2.2 },
  reits: { yieldPct: 6.5, appreciationPct: 3.8, volatility: 5.2, liquidity: 9.2 },
  cashReserve: { yieldPct: 4.5, appreciationPct: 0.0, volatility: 0.5, liquidity: 10.0 },
};

export function analyzePortfolio(input: AllocationInput): PortfolioMetrics {
  const safe = {
    residential: Math.max(0, input.residential),
    commercial: Math.max(0, input.commercial),
    landDevelopment: Math.max(0, input.landDevelopment),
    reits: Math.max(0, input.reits),
    cashReserve: Math.max(0, input.cashReserve),
  };
  const total =
    safe.residential +
    safe.commercial +
    safe.landDevelopment +
    safe.reits +
    safe.cashReserve;

  const normalized: AllocationInput =
    total > 0
      ? {
          residential: (safe.residential / total) * 100,
          commercial: (safe.commercial / total) * 100,
          landDevelopment: (safe.landDevelopment / total) * 100,
          reits: (safe.reits / total) * 100,
          cashReserve: (safe.cashReserve / total) * 100,
        }
      : {
          residential: 35,
          commercial: 25,
          landDevelopment: 10,
          reits: 15,
          cashReserve: 15,
        };

  const keys = Object.keys(normalized) as Array<keyof AllocationInput>;
  let expectedYieldPct = 0;
  let expectedAppreciationPct = 0;
  let volatilityScore = 0;
  let liquidityScore = 0;
  let largestSlicePct = 0;

  for (const k of keys) {
    const w = normalized[k] / 100;
    expectedYieldPct += w * ASSET_BENCHMARKS[k].yieldPct;
    expectedAppreciationPct += w * ASSET_BENCHMARKS[k].appreciationPct;
    volatilityScore += w * ASSET_BENCHMARKS[k].volatility;
    liquidityScore += w * ASSET_BENCHMARKS[k].liquidity;
    if (normalized[k] > largestSlicePct) {
      largestSlicePct = normalized[k];
    }
  }

  const totalAnnualReturnPct = expectedYieldPct + expectedAppreciationPct;

  let riskTier: PortfolioMetrics['riskTier'] = 'Balanced';
  if (volatilityScore < 3.6) riskTier = 'Conservative';
  else if (volatilityScore < 5.2) riskTier = 'Balanced';
  else if (volatilityScore < 6.7) riskTier = 'Growth';
  else riskTier = 'Aggressive';

  let diversificationGrade: PortfolioMetrics['diversificationGrade'] = 'Strong';
  let advice =
    'Well-balanced mix spanning steady cash yield, appreciation potential, and emergency liquidity.';

  if (largestSlicePct > 65 || normalized.cashReserve < 5) {
    diversificationGrade = 'Concentrated';
    advice =
      normalized.cashReserve < 5
        ? 'Emergency liquidity is below 5%. Keep a cash buffer for vacancies, taxes, or sudden repairs.'
        : 'More than 65% sits in one category. Spread exposure across uncorrelated property classes to lower downside risk.';
  } else if (largestSlicePct > 45 || normalized.cashReserve < 10) {
    diversificationGrade = 'Moderate';
    advice =
      'Decent foundation. Increasing liquid REITs or holding at least 10% cash reserve strengthens downturn resilience.';
  }

  return {
    normalized,
    expectedYieldPct,
    expectedAppreciationPct,
    totalAnnualReturnPct,
    volatilityScore,
    liquidityScore,
    riskTier,
    largestSlicePct,
    diversificationGrade,
    advice,
  };
}

export function analyzeDevelopment(
  inputs: DevelopmentInputs,
): DevelopmentAnalysis {
  const landCost = Math.max(0, inputs.landCost);
  const buildableSqFt = Math.max(1, inputs.buildableSqFt);
  const hardConstructionCost =
    buildableSqFt * Math.max(0, inputs.constructionCostPerSqFt);
  const softCosts = hardConstructionCost * (Math.max(0, inputs.softCostsPct) / 100);
  const contingencyCost =
    (hardConstructionCost + softCosts) *
    (Math.max(0, inputs.contingencyPct) / 100);
  const totalDevelopmentCost =
    landCost + hardConstructionCost + softCosts + contingencyCost;
  const grossDevelopmentValue =
    buildableSqFt * Math.max(0, inputs.salePricePerSqFt);
  const netProfit = grossDevelopmentValue - totalDevelopmentCost;
  const marginOnCostPct =
    totalDevelopmentCost > 0 ? (netProfit / totalDevelopmentCost) * 100 : 0;
  const marginOnGdvPct =
    grossDevelopmentValue > 0 ? (netProfit / grossDevelopmentValue) * 100 : 0;
  const costPerSqFtAllIn = totalDevelopmentCost / buildableSqFt;
  const breakEvenSalePricePerSqFt = costPerSqFtAllIn;

  const durationYears = Math.max(0.25, inputs.durationMonths / 12);
  const totalMultiple =
    totalDevelopmentCost > 0 ? grossDevelopmentValue / totalDevelopmentCost : 0;
  const annualizedReturnPct =
    totalMultiple > 0 ? (Math.pow(totalMultiple, 1 / durationYears) - 1) * 100 : -100;

  let feasibilityStatus: DealHealthStatus = 'healthy';
  let feasibilityLabel = 'Feasible Project';
  if (marginOnCostPct < 10 || netProfit < 0) {
    feasibilityStatus = 'high-risk';
    feasibilityLabel = 'Insufficient Margin';
  } else if (marginOnCostPct < 18) {
    feasibilityStatus = 'caution';
    feasibilityLabel = 'Tight Buffer';
  }

  return {
    hardConstructionCost,
    softCosts,
    contingencyCost,
    totalDevelopmentCost,
    grossDevelopmentValue,
    netProfit,
    marginOnCostPct,
    marginOnGdvPct,
    costPerSqFtAllIn,
    breakEvenSalePricePerSqFt,
    annualizedReturnPct,
    feasibilityStatus,
    feasibilityLabel,
  };
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode,
  compact = false,
): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (currency === 'INR') {
    if (compact) {
      if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)} Cr`;
      if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)} L`;
    }
    return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
  }
  if (compact) {
    if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(0)}K`;
  }
  return `${sign}$${Math.round(abs).toLocaleString('en-US')}`;
}

export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return 'N/A';
  return `${value.toFixed(decimals)}%`;
}

export function scoreQuiz(
  answers: Record<string, number>,
  questions: Array<{ id: string; correctIndex: number }>,
): { correct: number; total: number; percentage: number; passed: boolean } {
  const total = questions.length;
  if (total === 0) return { correct: 0, total: 0, percentage: 0, passed: false };
  let correct = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) correct += 1;
  }
  const percentage = Math.round((correct / total) * 100);
  return { correct, total, percentage, passed: percentage >= 70 };
}

export function validateLeadForm(data: {
  fullName: string;
  email: string;
  phone: string;
  role: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digitsOnly = data.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (!data.role.trim()) {
    errors.role = 'Please select your primary goal.';
  }
  return errors;
}

export function escapeCsvCell(value: string): string {
  const needsQuotes = /[",\n\r]/.test(value);
  const safe = value.replace(/"/g, '""');
  return needsQuotes ? `"${safe}"` : safe;
}
