import { CurrencyCode, DealInputs, DevelopmentInputs } from '../utils/propertyMath';

export interface BundleRight {
  id: string;
  title: string;
  shortDesc: string;
  example: string;
}

export interface AssetClassGuide {
  id: string;
  name: string;
  typicalYield: string;
  riskProfile: string;
  horizon: string;
  summary: string;
  idealFor: string;
  keyCheck: string;
  image?: string;
}

export interface RoadmapStep {
  step: string;
  title: string;
  audience: 'both' | 'beginner' | 'developer';
  summary: string;
  actionTip: string;
  pitfallToAvoid: string;
}

export interface ChecklistItem {
  id: string;
  phase: 'Legal & Title' | 'Financial & Risk' | 'Physical & Market';
  label: string;
  audience: 'beginner' | 'developer' | 'both';
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizTrack {
  id: string;
  title: string;
  level: string;
  duration: string;
  description: string;
  questions: QuizQuestion[];
}

export const OWNER_NAME = 'RAJVEER RATHORE';

export const BUNDLE_OF_RIGHTS: BundleRight[] = [
  {
    id: 'possession',
    title: 'Right of Possession',
    shortDesc: 'The legal authority to occupy and hold the property once title transfers to you.',
    example: 'Always verify that no undocumented tenants or squatters hold physical possession before signing the final deed.',
  },
  {
    id: 'control',
    title: 'Right of Control',
    shortDesc: 'Freedom to renovate, use, or alter the asset within zoning, HOA, and municipal building bylaws.',
    example: 'A commercial buyer checks allowable floor-space ratio (FAR/FSI) before assuming they can add extra storeys.',
  },
  {
    id: 'enjoyment',
    title: 'Right of Enjoyment',
    shortDesc: 'Legal protection to use the property peacefully without unlawful interference from neighbors or third parties.',
    example: 'Check for existing easements, shared driveways, or right-of-way claims recorded on the title abstract.',
  },
  {
    id: 'exclusion',
    title: 'Right of Exclusion',
    shortDesc: 'Authority to restrict entry and decide who may access or operate inside the property boundaries.',
    example: 'Clear physical demarcation through a licensed surveyor prevents costly boundary disputes during fencing or construction.',
  },
  {
    id: 'disposition',
    title: 'Right of Disposition',
    shortDesc: 'The ability to sell, lease, gift, mortgage, or pass the property to heirs in the future.',
    example: 'Ensure the land is freehold or that leasehold transfer permissions and capital-gains rules are transparent before purchase.',
  },
];

export const ASSET_CLASSES: AssetClassGuide[] = [
  {
    id: 'residential',
    name: 'Residential Property',
    typicalYield: '2.5% – 4.5% net yield',
    riskProfile: 'Low to Moderate',
    horizon: '5 – 12 years',
    summary:
      'Apartments, townhouses, villas, and single-family homes. Demand tracks household formation, school districts, commute corridors, and mortgage affordability.',
    idealFor: 'Beginners seeking tangible shelter, steady long-term appreciation, and easier bank financing.',
    keyCheck: 'Compare net rent against total EMI plus maintenance, property tax, and 1 month/year vacancy.',
    image: '/src/assets/images/hero_modern_architecture_1798707739711.jpg',
  },
  {
    id: 'commercial',
    name: 'Commercial & Retail',
    typicalYield: '6.5% – 9.0% net yield',
    riskProfile: 'Moderate',
    horizon: '7 – 15 years',
    summary:
      'Office floors, high-street retail, clinics, and co-working spaces. Returns depend on lease lock-in duration, tenant credit quality, and footfall durability.',
    idealFor: 'Income-focused investors ready for larger tickets and longer vacant re-letting cycles.',
    keyCheck: 'Inspect lease escalation clauses (typically 5%–15% every 1–3 years) and tenant security deposit coverage.',
    image: '/src/assets/images/asset_commercial_district_1798707742479.jpg',
  },
  {
    id: 'land',
    name: 'Land & Development',
    typicalYield: '0% – 1% holding yield',
    riskProfile: 'High (Approval & Timing)',
    horizon: '3 – 10 years',
    summary:
      'Raw acreage, plotted layouts, and infill redevelopment parcels. Land produces no built cash flow until entitled, subdivided, or developed into sellable units.',
    idealFor: 'Patient buyers and developers who understand zoning conversions, infrastructure pipelines, and carrying costs.',
    keyCheck: 'Confirm master-plan land use, clear road access width, flood plain elevation, and clean 30-year chain of title.',
    image: '/src/assets/images/asset_land_development_1798707742163.jpg',
  },
  {
    id: 'reits',
    name: 'REITs & Fractional',
    typicalYield: '5.5% – 7.5% dividend',
    riskProfile: 'Moderate (Market Liquid)',
    horizon: '3 – 7+ years',
    summary:
      'Publicly traded Real Estate Investment Trusts let you own income-producing office parks, malls, and warehouses with small capital and daily market liquidity.',
    idealFor: 'New investors building diversification while keeping emergency liquidity without landlord chores.',
    keyCheck: 'Review occupancy %, debt-to-asset ratio (prefer below 35%–40%), and distribution coverage from operating cash flow.',
  },
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    step: '01',
    title: 'Define Objective, Horizon & Liquidity Buffer',
    audience: 'both',
    summary:
      'Decide before viewing a single listing whether the deal is for personal use, monthly income, long-term appreciation, or development resale.',
    actionTip:
      'Keep 6–12 months of living expenses and debt-service reserves outside the property down payment.',
    pitfallToAvoid:
      'Locking 100% of net worth into an illiquid plot because a broker claims prices will double soon.',
  },
  {
    step: '02',
    title: 'Shortlist Micro-Markets Using Real Demand Drivers',
    audience: 'beginner',
    summary:
      'Study job centers, transit corridors, hospitals, universities, and active infrastructure completion dates rather than broad city averages.',
    actionTip:
      'Walk the neighborhood at 8 AM and 8 PM on weekdays to inspect traffic, waterlogging, noise, and shop occupancy.',
    pitfallToAvoid:
      'Relying solely on brochure renders or seller-provided appreciation projections.',
  },
  {
    step: '03',
    title: 'Run Conservative Numbers Before Negotiating',
    audience: 'both',
    summary:
      'Price the deal using worst-case assumptions: 8%–10% vacancy, full operating expenses, registration fees, stamp duty, and stress-tested interest rates.',
    actionTip:
      'If a rental unit still breaks even at +1.5% higher mortgage rates, your downside protection is solid.',
    pitfallToAvoid:
      'Confusing gross rental yield with net cash flow after taxes, HOA dues, repairs, and loan EMIs.',
  },
  {
    step: '04',
    title: 'Verify Chain of Title, Approvals & Encumbrances',
    audience: 'both',
    summary:
      'Hire an independent real estate lawyer to trace 30 years of ownership transfers, liens, pending litigation, and municipal completion certificates.',
    actionTip:
      'Match physical plot dimensions on-site against the government survey map and approved building plan.',
    pitfallToAvoid:
      'Skipping independent legal counsel because the seller offers their own lawyer for free.',
  },
  {
    step: '05',
    title: 'Feasibility, Entitlements & Construction Cost Buffer',
    audience: 'developer',
    summary:
      'Developers lock profitability at land acquisition. Build a detailed line-item budget including soft approvals, financing interest, and 10%+ contingency.',
    actionTip:
      'Secure fixed-price contractor milestones tied to independent engineer sign-off rather than calendar dates.',
    pitfallToAvoid:
      'Under-budgeting utility hookups, soil testing, statutory permits, and marketing absorption time.',
  },
  {
    step: '06',
    title: 'Protect Your Deal Structure & Exit Plan',
    audience: 'both',
    summary:
      'Use conditional offers tied to financing approval, inspection results, and clean title delivery. Always map two exit paths (sale or long-term lease).',
    actionTip:
      'Document every payment via traceable banking channels and record agreements at the official registry.',
    pitfallToAvoid:
      'Paying large non-refundable token amounts before receiving verifiable title and approval copies.',
  },
];

export const DUE_DILIGENCE_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-title',
    phase: 'Legal & Title',
    label: 'Verified 30-year chain of title and zero pending court disputes',
    audience: 'both',
  },
  {
    id: 'chk-encumbrance',
    phase: 'Legal & Title',
    label: 'Pulled latest Encumbrance / Lien Certificate confirming no hidden mortgages',
    audience: 'both',
  },
  {
    id: 'chk-zoning',
    phase: 'Legal & Title',
    label: 'Confirmed zoning/land-use designation and approved building plan (CC/OC)',
    audience: 'developer',
  },
  {
    id: 'chk-rera',
    phase: 'Legal & Title',
    label: 'Verified developer statutory registration & escrow compliance for under-construction units',
    audience: 'beginner',
  },
  {
    id: 'chk-dscr',
    phase: 'Financial & Risk',
    label: 'Stress-tested DSCR and monthly cash flow at +1.5% higher interest rate',
    audience: 'both',
  },
  {
    id: 'chk-allin',
    phase: 'Financial & Risk',
    label: 'Included stamp duty, registration, legal fees, brokerage, and fit-out in total cost',
    audience: 'beginner',
  },
  {
    id: 'chk-reserve',
    phase: 'Financial & Risk',
    label: 'Maintained separate cash reserve equal to 6–12 months of debt service',
    audience: 'both',
  },
  {
    id: 'chk-contingency',
    phase: 'Financial & Risk',
    label: 'Added at least 8%–12% construction cost contingency on development budgets',
    audience: 'developer',
  },
  {
    id: 'chk-comps',
    phase: 'Physical & Market',
    label: 'Cross-checked 3–5 recent registered comparable sales (not asking prices)',
    audience: 'both',
  },
  {
    id: 'chk-inspect',
    phase: 'Physical & Market',
    label: 'Completed structural, plumbing, seepage, and drainage inspection',
    audience: 'beginner',
  },
  {
    id: 'chk-survey',
    phase: 'Physical & Market',
    label: 'Ordered physical boundary survey and geotechnical soil test before excavation',
    audience: 'developer',
  },
  {
    id: 'chk-exit',
    phase: 'Physical & Market',
    label: 'Documented both primary exit strategy and backup rental hold plan',
    audience: 'both',
  },
];

export const RISK_PRINCIPLES = [
  {
    title: 'Never Rely on One Appreciation Bet',
    detail: 'Cash flow pays the mortgage while you wait. If prices stall for 4 years, positive net yield keeps you from becoming a forced seller.',
  },
  {
    title: 'Match Debt Maturity to Asset Liquidity',
    detail: 'Avoid financing slow-moving raw land with short-term high-interest debt. Long-term assets require patient, fixed or capped capital.',
  },
  {
    title: 'Diversify Across Four Dimensions',
    detail: 'Spread exposure across asset type (residential, commercial, REITs), geography, tenant industries, and acquisition timing.',
  },
  {
    title: 'Separate Title Risk From Price Risk',
    detail: 'A discounted property with defective title is never a bargain. Overpaying slightly for clean title beats fighting a decade-long lawsuit.',
  },
];

export const QUIZ_TRACKS: QuizTrack[] = [
  {
    id: 'fundamentals',
    title: 'Real Estate Fundamentals & Rights',
    level: 'Beginner',
    duration: '4 min',
    description: 'Test what real estate actually means, the bundle of legal rights, and how asset classes differ.',
    questions: [
      {
        id: 'f1',
        prompt: 'What is the fundamental distinction between "real property" and personal property?',
        options: [
          'Real property only refers to luxury homes above a certain price.',
          'Real property includes land, permanent attachments, and the legal bundle of rights tied to them.',
          'Real property excludes air and subsurface rights by law.',
          'Personal property cannot be bought with bank financing.',
        ],
        correctIndex: 1,
        explanation: 'Real estate means land plus permanent improvements, while real property encompasses the legal bundle of rights (possession, control, enjoyment, exclusion, and disposition).',
      },
      {
        id: 'f2',
        prompt: 'Which right in the bundle of rights allows an owner to lease, gift, or sell a property?',
        options: [
          'Right of Exclusion',
          'Right of Enjoyment',
          'Right of Disposition',
          'Right of Encumbrance',
        ],
        correctIndex: 2,
        explanation: 'The Right of Disposition gives the legal owner authority to transfer title permanently (sell/gift) or temporarily (lease) to others.',
      },
      {
        id: 'f3',
        prompt: 'Why do investors typically expect a higher rental yield from commercial retail than residential apartments?',
        options: [
          'Commercial units never require repairs or maintenance.',
          'Commercial leases carry longer re-letting vacancies and business-cycle risk.',
          'Banks ban mortgages on residential apartments.',
          'Commercial buildings appreciate twice as fast in every market.',
        ],
        correctIndex: 1,
        explanation: 'Higher net yield compensates commercial investors for specialized tenant build-outs, economic sensitivity, and potentially longer downtime between tenants.',
      },
      {
        id: 'f4',
        prompt: 'What is the main advantage of allocating a portion of capital into REITs alongside physical property?',
        options: [
          'Guaranteed fixed returns with zero price movement.',
          'Ability to live inside the property rent-free.',
          'High market liquidity, small ticket entry, and diversification across many buildings.',
          'Complete exemption from all corporate debt.',
        ],
        correctIndex: 2,
        explanation: 'REITs trade on exchanges so you can rebalance or raise cash quickly, gaining exposure to institutional assets without managing tenants directly.',
      },
      {
        id: 'f5',
        prompt: 'Which item belongs to Net Operating Income (NOI) calculations?',
        options: [
          'Effective rental income minus operating expenses, before mortgage debt service.',
          'Gross asking rent before subtracting vacancies or maintenance.',
          'Annual loan principal repayment plus down payment.',
          'Expected 10-year resale appreciation.',
        ],
        correctIndex: 0,
        explanation: 'NOI measures the property’s core operating profitability independent of how it is financed: Effective Gross Income minus operating expenses (taxes, insurance, upkeep, management).',
      },
    ],
  },
  {
    id: 'dealing',
    title: 'Property Dealing & Safe Valuation',
    level: 'Intermediate',
    duration: '5 min',
    description: 'Practice reading cap rates, DSCR, comparable sales, and spotting legal red flags before signing.',
    questions: [
      {
        id: 'd1',
        prompt: 'A property produces ₹12,00,000 in annual NOI and sells for ₹2,00,00,000. What is its Cap Rate?',
        options: ['4.5%', '6.0%', '8.0%', '12.0%'],
        correctIndex: 1,
        explanation: 'Cap Rate = NOI ÷ Purchase Price. Here, 12,00,000 ÷ 2,00,00,000 = 0.06, or 6.0%.',
      },
      {
        id: 'd2',
        prompt: 'What does a Debt Service Coverage Ratio (DSCR) of 0.88 tell you?',
        options: [
          'The property generates 88% profit margin after paying all loans.',
          'Net operating income falls short of covering the mortgage payments each year.',
          'The down payment equals 88% of the purchase price.',
          'The tenant has signed an 88-month lock-in agreement.',
        ],
        correctIndex: 1,
        explanation: 'DSCR below 1.0 means operating income cannot pay annual debt service. You would have to inject outside cash every month just to keep the loan current.',
      },
      {
        id: 'd3',
        prompt: 'Which price benchmark is most reliable when estimating fair market value?',
        options: [
          'Average online asking prices in the seller’s social media group.',
          'Recent registered comparable sales of similar size, age, and micro-location.',
          'The developer’s projected price five years from now.',
          'The replacement cost of furniture inside the flat.',
        ],
        correctIndex: 1,
        explanation: 'Asking prices reflect seller optimism. Closed, registered comparable sales show what qualified buyers actually paid.',
      },
      {
        id: 'd4',
        prompt: 'Before paying a large token advance on a resale plot, which verification step comes first?',
        options: [
          'Hiring an interior designer.',
          'Independent lawyer review of chain of title, encumbrance certificate, and survey boundaries.',
          'Listing the plot for resale at a 20% markup.',
          'Taking verbal assurance from a local acquaintance.',
        ],
        correctIndex: 1,
        explanation: 'Independent title verification confirms the seller actually owns the parcel free of hidden liens, disputes, or boundary overlaps.',
      },
      {
        id: 'd5',
        prompt: 'How do stamp duty, legal fees, and registration charges affect your Cash-on-Cash Return?',
        options: [
          'They have zero impact on returns.',
          'They increase total cash invested, which lowers your Cash-on-Cash Return percentage.',
          'They automatically count as annual rental income.',
          'They are refunded when you collect the first month of rent.',
        ],
        correctIndex: 1,
        explanation: 'Cash-on-Cash Return divides annual pre-tax cash flow by total cash invested (down payment + closing costs). Higher closing costs increase the denominator and lower yield.',
      },
    ],
  },
  {
    id: 'development',
    title: 'Development & Risk Management',
    level: 'Developer Track',
    duration: '5 min',
    description: 'Master feasibility margins, construction contingencies, diversification, and downside protection.',
    questions: [
      {
        id: 'dv1',
        prompt: 'Why do experienced developers include an 8%–12% contingency line item in feasibility budgets?',
        options: [
          'To inflate the loan size unnecessarily.',
          'To absorb unforeseen soil issues, material price swings, and approval delays without stalling.',
          'To pay extra brokerage commissions.',
          'Because local law forbids returning unused cash.',
        ],
        correctIndex: 1,
        explanation: 'Real-world builds encounter surprises in foundation work, utility rerouting, and raw material inflation. Contingency protects project solvency.',
      },
      {
        id: 'dv2',
        prompt: 'In development math, what is Gross Development Value (GDV)?',
        options: [
          'Land purchase price plus architects’ fees.',
          'Estimated total revenue from selling all completed units before subtracting project costs.',
          'Property taxes paid during construction.',
          'Cash remaining in the developer’s bank after closing.',
        ],
        correctIndex: 1,
        explanation: 'GDV represents the expected completed resale value of the finished development. Subtracting Total Development Cost yields projected developer profit.',
      },
      {
        id: 'dv3',
        prompt: 'Which financing mismatch creates the highest risk of forced liquidation during a slow market?',
        options: [
          'Long-term fixed-rate loan on a stabilized multi-tenant residential building.',
          'Low leverage combined with a 12-month cash reserve.',
          'High-interest short-term debt used to hold raw unentitled land with zero income.',
          'Joint-venture equity funded with patient long-term capital.',
        ],
        correctIndex: 2,
        explanation: 'Raw land generates no cash flow while short-term interest compounds rapidly. If approvals or sales slip by a year, default risk spikes.',
      },
      {
        id: 'dv4',
        prompt: 'What is the smartest definition of portfolio diversification in real estate?',
        options: [
          'Buying five identical apartments on the exact same floor.',
          'Balancing exposure across asset classes, micro-markets, tenant profiles, and liquid reserves.',
          'Putting 100% of funds into speculative pre-launch land.',
          'Never inspecting a property personally.',
        ],
        correctIndex: 1,
        explanation: 'True diversification reduces correlation. If one micro-market or sector softens, steady cash flow from other holdings and reserves protects your portfolio.',
      },
      {
        id: 'dv5',
        prompt: 'When does a developer realistically lock in the majority of their project margin?',
        options: [
          'Only after running social media ads.',
          'At land acquisition and entitlement pricing, using disciplined feasibility math.',
          'By skipping soil tests and structural engineering.',
          'During the handover ceremony.',
        ],
        correctIndex: 1,
        explanation: 'Overpaying for land makes hitting healthy margins nearly impossible even if construction runs smoothly. Disciplined buying builds margin of safety on day one.',
      },
    ],
  },
];

export interface DealPreset {
  label: string;
  inputs: Record<CurrencyCode, DealInputs>;
}

export const DEAL_PRESETS: DealPreset[] = [
  {
    label: 'Residential Rental',
    inputs: {
      INR: {
        name: '2BHK Urban Rental',
        purchasePrice: 8500000,
        downPaymentPct: 25,
        interestRatePct: 8.6,
        loanTermYears: 20,
        closingCostsPct: 7,
        monthlyRent: 34000,
        vacancyPct: 6,
        operatingExpensePct: 18,
        annualAppreciationPct: 6.5,
      },
      USD: {
        name: 'Suburban Duplex Rental',
        purchasePrice: 360000,
        downPaymentPct: 25,
        interestRatePct: 6.6,
        loanTermYears: 30,
        closingCostsPct: 3.5,
        monthlyRent: 2700,
        vacancyPct: 6,
        operatingExpensePct: 24,
        annualAppreciationPct: 4.5,
      },
    },
  },
  {
    label: 'Commercial Office',
    inputs: {
      INR: {
        name: 'Grade-A Retail Suite',
        purchasePrice: 18000000,
        downPaymentPct: 45,
        interestRatePct: 8.8,
        loanTermYears: 20,
        closingCostsPct: 5,
        monthlyRent: 168000,
        vacancyPct: 5,
        operatingExpensePct: 14,
        annualAppreciationPct: 5.5,
      },
      USD: {
        name: 'Corner Retail Condo',
        purchasePrice: 650000,
        downPaymentPct: 40,
        interestRatePct: 6.8,
        loanTermYears: 25,
        closingCostsPct: 3,
        monthlyRent: 6400,
        vacancyPct: 6,
        operatingExpensePct: 18,
        annualAppreciationPct: 4.5,
      },
    },
  },
  {
    label: 'High-Leverage Stress',
    inputs: {
      INR: {
        name: 'High-EMI Speculative Flat',
        purchasePrice: 12000000,
        downPaymentPct: 15,
        interestRatePct: 9.5,
        loanTermYears: 15,
        closingCostsPct: 8,
        monthlyRent: 38000,
        vacancyPct: 10,
        operatingExpensePct: 20,
        annualAppreciationPct: 5.0,
      },
      USD: {
        name: 'Low-Down Luxury Condo',
        purchasePrice: 520000,
        downPaymentPct: 15,
        interestRatePct: 7.6,
        loanTermYears: 20,
        closingCostsPct: 4,
        monthlyRent: 2600,
        vacancyPct: 10,
        operatingExpensePct: 28,
        annualAppreciationPct: 3.5,
      },
    },
  },
];

export const DEFAULT_DEVELOPMENT_INPUTS: Record<CurrencyCode, DevelopmentInputs> = {
  INR: {
    landCost: 22000000,
    buildableSqFt: 12000,
    constructionCostPerSqFt: 2400,
    softCostsPct: 12,
    contingencyPct: 10,
    salePricePerSqFt: 6200,
    durationMonths: 24,
  },
  USD: {
    landCost: 420000,
    buildableSqFt: 8000,
    constructionCostPerSqFt: 185,
    softCostsPct: 14,
    contingencyPct: 10,
    salePricePerSqFt: 340,
    durationMonths: 20,
  },
};
