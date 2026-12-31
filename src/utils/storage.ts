import { CurrencyCode, DealInputs } from './propertyMath';

export interface SavedDeal {
  id: string;
  savedAt: string;
  currency: CurrencyCode;
  inputs: DealInputs;
  capRatePct: number;
  monthlyCashFlow: number;
  dscr: number;
  healthLabel: string;
}

export interface LeadInquiry {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  budgetRange: string;
  goal: string;
}

export interface QuizRecord {
  bestScorePct: number;
  attempts: number;
  passed: boolean;
  lastTakenAt: string;
}

const KEYS = {
  checklist: 'rr_estate_checklist_v1',
  savedDeals: 'rr_estate_saved_deals_v1',
  leads: 'rr_estate_leads_v1',
  quizRecords: 'rr_estate_quiz_records_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadChecklistState(): Record<string, boolean> {
  return safeRead<Record<string, boolean>>(KEYS.checklist, {});
}

export function saveChecklistState(state: Record<string, boolean>): void {
  safeWrite(KEYS.checklist, state);
}

export function loadSavedDeals(): SavedDeal[] {
  return safeRead<SavedDeal[]>(KEYS.savedDeals, []);
}

export function saveDealsList(deals: SavedDeal[]): void {
  safeWrite(KEYS.savedDeals, deals);
}

export function loadLeads(): LeadInquiry[] {
  return safeRead<LeadInquiry[]>(KEYS.leads, []);
}

export function saveLeads(leads: LeadInquiry[]): void {
  safeWrite(KEYS.leads, leads);
}

export function loadQuizRecords(): Record<string, QuizRecord> {
  return safeRead<Record<string, QuizRecord>>(KEYS.quizRecords, {});
}

export function saveQuizRecords(records: Record<string, QuizRecord>): void {
  safeWrite(KEYS.quizRecords, records);
}
