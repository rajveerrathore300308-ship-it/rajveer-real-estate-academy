import { useEffect, useState } from 'react';
import { HeaderHero } from './components/HeaderHero';
import { FoundationsSection } from './components/FoundationsSection';
import { GuidesSection } from './components/GuidesSection';
import { MarketAnalysisStudio } from './components/MarketAnalysisStudio';
import { QuizSection } from './components/QuizSection';
import { ConsultationFooter } from './components/ConsultationFooter';
import { DUE_DILIGENCE_CHECKLIST, QUIZ_TRACKS } from './data/academyContent';
import {
  LeadInquiry,
  loadChecklistState,
  loadLeads,
  loadQuizRecords,
  loadSavedDeals,
  QuizRecord,
  saveChecklistState,
  SavedDeal,
  saveDealsList,
  saveLeads,
  saveQuizRecords,
} from './utils/storage';

export default function App() {
  const [checklistState, setChecklistState] = useState<Record<string, boolean>>(() =>
    loadChecklistState(),
  );
  const [savedDeals, setSavedDeals] = useState<SavedDeal[]>(() => loadSavedDeals());
  const [leads, setLeads] = useState<LeadInquiry[]>(() => loadLeads());
  const [quizRecords, setQuizRecords] = useState<Record<string, QuizRecord>>(() =>
    loadQuizRecords(),
  );

  useEffect(() => {
    saveChecklistState(checklistState);
  }, [checklistState]);

  useEffect(() => {
    saveDealsList(savedDeals);
  }, [savedDeals]);

  useEffect(() => {
    saveLeads(leads);
  }, [leads]);

  useEffect(() => {
    saveQuizRecords(quizRecords);
  }, [quizRecords]);

  const handleToggleChecklist = (id: string) => {
    setChecklistState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetChecklist = () => {
    setChecklistState({});
  };

  const handleSaveDeal = (deal: SavedDeal) => {
    setSavedDeals((prev) => [deal, ...prev]);
  };

  const handleDeleteDeal = (id: string) => {
    setSavedDeals((prev) => prev.filter((d) => d.id !== id));
  };

  const handleAddLead = (lead: LeadInquiry) => {
    setLeads((prev) => [lead, ...prev]);
  };

  const handleCompleteQuiz = (trackId: string, percentage: number, passed: boolean) => {
    setQuizRecords((prev) => {
      const existing = prev[trackId];
      return {
        ...prev,
        [trackId]: {
          bestScorePct: Math.max(existing?.bestScorePct ?? 0, percentage),
          attempts: (existing?.attempts ?? 0) + 1,
          passed: Boolean(existing?.passed || passed),
          lastTakenAt: new Date().toLocaleDateString(),
        },
      };
    });
  };

  const checklistDone = DUE_DILIGENCE_CHECKLIST.filter(
    (item) => Boolean(checklistState[item.id]),
  ).length;

  const quizzesPassed = QUIZ_TRACKS.filter(
    (t) => Boolean(quizRecords[t.id]?.passed),
  ).length;

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900">
      {/* Subtle diagonal ownership watermark requested by Rajveer Rathore */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 rr-watermark-layer"
      />

      <main className="relative">
        <HeaderHero
          checklistDone={checklistDone}
          checklistTotal={DUE_DILIGENCE_CHECKLIST.length}
          quizzesPassed={quizzesPassed}
          totalQuizzes={QUIZ_TRACKS.length}
          savedDealsCount={savedDeals.length}
        />

        <FoundationsSection />

        <GuidesSection
          checklistState={checklistState}
          onToggleChecklist={handleToggleChecklist}
          onResetChecklist={handleResetChecklist}
        />

        <MarketAnalysisStudio
          savedDeals={savedDeals}
          onSaveDeal={handleSaveDeal}
          onDeleteDeal={handleDeleteDeal}
        />

        <QuizSection
          quizRecords={quizRecords}
          onCompleteQuiz={handleCompleteQuiz}
        />

        <ConsultationFooter leads={leads} onAddLead={handleAddLead} />
      </main>
    </div>
  );
}
