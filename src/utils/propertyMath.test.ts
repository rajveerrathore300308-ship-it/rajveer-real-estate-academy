import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeDeal,
  analyzeDevelopment,
  analyzePortfolio,
  calculateMonthlyMortgage,
  formatCurrency,
  scoreQuiz,
  validateLeadForm,
} from './propertyMath';

test('calculateMonthlyMortgage computes standard amortized payment', () => {
  const payment = calculateMonthlyMortgage(300000, 6, 30);
  assert.ok(payment > 1798 && payment < 1800, `Expected ~1798.65, got ${payment}`);
  assert.equal(calculateMonthlyMortgage(0, 6, 30), 0);
  assert.equal(calculateMonthlyMortgage(120000, 0, 10), 1000);
});

test('analyzeDeal flags negative cash flow as high-risk and healthy deal accurately', () => {
  const risky = analyzeDeal({
    name: 'Overpriced Condo',
    purchasePrice: 500000,
    downPaymentPct: 10,
    interestRatePct: 8.5,
    loanTermYears: 20,
    closingCostsPct: 3,
    monthlyRent: 2000,
    vacancyPct: 10,
    operatingExpensePct: 30,
    annualAppreciationPct: 3,
  });
  assert.equal(risky.healthStatus, 'high-risk');
  assert.ok(risky.monthlyCashFlow < 0);
  assert.equal(risky.projection5Yr.length, 5);

  const healthy = analyzeDeal({
    name: 'Strong Commercial Unit',
    purchasePrice: 500000,
    downPaymentPct: 35,
    interestRatePct: 6.5,
    loanTermYears: 25,
    closingCostsPct: 3,
    monthlyRent: 6000,
    vacancyPct: 5,
    operatingExpensePct: 22,
    annualAppreciationPct: 5,
  });
  assert.equal(healthy.healthStatus, 'healthy');
  assert.ok(healthy.capRatePct > 7);
  assert.ok(healthy.dscr > 1.3);
  assert.ok(healthy.fiveYearTotalProfit > 0);
});

test('analyzePortfolio normalizes weights and detects concentration risk', () => {
  const concentrated = analyzePortfolio({
    residential: 90,
    commercial: 5,
    landDevelopment: 5,
    reits: 0,
    cashReserve: 0,
  });
  assert.equal(concentrated.diversificationGrade, 'Concentrated');
  assert.equal(Math.round(concentrated.normalized.residential), 90);

  const balanced = analyzePortfolio({
    residential: 30,
    commercial: 25,
    landDevelopment: 15,
    reits: 15,
    cashReserve: 15,
  });
  assert.equal(balanced.diversificationGrade, 'Strong');
  assert.ok(balanced.totalAnnualReturnPct > 7);
});

test('analyzeDevelopment computes total cost, GDV, margin, and feasibility', () => {
  const dev = analyzeDevelopment({
    landCost: 200000,
    buildableSqFt: 5000,
    constructionCostPerSqFt: 120,
    softCostsPct: 12,
    contingencyPct: 8,
    salePricePerSqFt: 250,
    durationMonths: 18,
  });
  assert.equal(dev.hardConstructionCost, 600000);
  assert.equal(dev.softCosts, 72000);
  assert.ok(dev.totalDevelopmentCost > 900000);
  assert.equal(dev.grossDevelopmentValue, 1250000);
  assert.ok(dev.netProfit > 250000);
  assert.equal(dev.feasibilityStatus, 'healthy');
});

test('scoreQuiz calculates score percentage and pass threshold', () => {
  const result = scoreQuiz(
    { q1: 1, q2: 0, q3: 2, q4: 1 },
    [
      { id: 'q1', correctIndex: 1 },
      { id: 'q2', correctIndex: 0 },
      { id: 'q3', correctIndex: 2 },
      { id: 'q4', correctIndex: 3 },
    ],
  );
  assert.equal(result.correct, 3);
  assert.equal(result.percentage, 75);
  assert.equal(result.passed, true);
});

test('validateLeadForm catches missing/invalid fields and accepts valid input', () => {
  const invalid = validateLeadForm({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    role: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.role);

  const valid = validateLeadForm({
    fullName: 'Ananya Verma',
    email: 'ananya@example.com',
    phone: '+91 98765 43210',
    role: 'First-time investor',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('formatCurrency formats INR compact values cleanly', () => {
  assert.equal(formatCurrency(15000000, 'INR', true), '₹1.50 Cr');
  assert.equal(formatCurrency(850000, 'INR', true), '₹8.5 L');
  assert.equal(formatCurrency(1250000, 'USD', true), '$1.25M');
});
