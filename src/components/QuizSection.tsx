import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { OWNER_NAME, QUIZ_TRACKS } from '../data/academyContent';
import { scoreQuiz } from '../utils/propertyMath';
import { QuizRecord } from '../utils/storage';

interface QuizSectionProps {
  quizRecords: Record<string, QuizRecord>;
  onCompleteQuiz: (trackId: string, percentage: number, passed: boolean) => void;
}

export function QuizSection({ quizRecords, onCompleteQuiz }: QuizSectionProps) {
  const [selectedTrackId, setSelectedTrackId] = useState(QUIZ_TRACKS[0].id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const track =
    QUIZ_TRACKS.find((t) => t.id === selectedTrackId) ?? QUIZ_TRACKS[0];
  const question = track.questions[currentIndex];
  const selectedOption = answers[question?.id ?? ''];
  const isAnswered = selectedOption !== undefined;

  const result = scoreQuiz(answers, track.questions);

  const handleSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId);
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const handleChooseOption = (optionIndex: number) => {
    if (isAnswered) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < track.questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const finalScore = scoreQuiz(answers, track.questions);
      onCompleteQuiz(track.id, finalScore.percentage, finalScore.passed);
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
  };

  return (
    <section id="quizzes" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-900">
            04. Interactive Knowledge Quizzes
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Verify your real estate judgment
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Choose a track, answer real-world scenarios, and get immediate explanations
            after each response. Pass with 70% or higher.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Track Selector */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            {QUIZ_TRACKS.map((t) => {
              const active = t.id === track.id;
              const rec = quizRecords[t.id];
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTrack(t.id)}
                  aria-pressed={active}
                  className={`rounded-lg border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 ${
                    active
                      ? 'border-emerald-900 bg-emerald-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={active ? 'text-emerald-200' : 'text-slate-500'}>
                      {t.level} · {t.duration} · {t.questions.length} Qs
                    </span>
                    {rec && (
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          active ? 'text-white' : 'text-emerald-900'
                        }`}
                      >
                        Best {rec.bestScorePct}%
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold">
                    {t.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      active ? 'text-emerald-100' : 'text-slate-600'
                    }`}
                  >
                    {t.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quiz Stage */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 lg:col-span-8 lg:p-8">
            {!finished ? (
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <p className="text-xs font-medium text-slate-600">
                    {track.title}
                  </p>
                  <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                    Question {currentIndex + 1} of {track.questions.length}
                  </p>
                </div>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-emerald-800 transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${(currentIndex + (isAnswered ? 1 : 0)) / track.questions.length})`,
                    }}
                  />
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                  {question.prompt}
                </h3>

                <div className="mt-6 space-y-3">
                  {question.options.map((opt, idx) => {
                    const chosen = selectedOption === idx;
                    const isCorrect = idx === question.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:border-emerald-700 hover:bg-emerald-50/40';
                    if (isAnswered) {
                      if (isCorrect) {
                        cls = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (chosen && !isCorrect) {
                        cls = 'border-red-400 bg-red-50 text-red-950';
                      } else {
                        cls = 'border-slate-200 bg-white/70 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleChooseOption(idx)}
                        className={`flex w-full items-start gap-3 rounded-md border p-4 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 ${cls}`}
                      >
                        <span className="mt-0.5 font-mono text-xs font-semibold text-slate-500 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                        )}
                        {isAnswered && chosen && !isCorrect && (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-red-600"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-6 rounded-md border border-slate-200 bg-white p-4">
                    <p
                      className={`text-xs font-semibold ${
                        selectedOption === question.correctIndex
                          ? 'text-emerald-800'
                          : 'text-red-700'
                      }`}
                    >
                      {selectedOption === question.correctIndex
                        ? 'Correct answer'
                        : 'Not quite right'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {question.explanation}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="rounded-md bg-emerald-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                      >
                        {currentIndex + 1 < track.questions.length
                          ? 'Next Question'
                          : 'View Score Summary'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div
                data-testid="quiz-summary"
                className="relative overflow-hidden rounded-lg border border-slate-200 bg-white p-8 text-center rr-watermark-layer"
              >
                <div className="relative">
                  <Award
                    className={`mx-auto h-10 w-10 ${
                      result.passed ? 'text-emerald-800' : 'text-amber-700'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-xs font-semibold text-slate-500">
                    {result.passed ? 'Assessment Passed' : 'Keep Practicing'}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-slate-900">
                    {result.correct} / {result.total} ({result.percentage}%)
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    {result.passed
                      ? `Strong command of ${track.title}. Your result has been saved locally under your study progress.`
                      : `Review the step-by-step guides and retry ${track.title} to clear the 70% threshold.`}
                  </p>

                  <div className="mx-auto mt-6 max-w-sm border-y border-slate-200 py-3">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-slate-500">
                      ISSUED BY {OWNER_NAME} REAL ESTATE ACADEMY
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Retry Quiz
                    </button>
                    <a
                      href="#consultation"
                      className="inline-flex items-center rounded-md bg-emerald-900 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                    >
                      Request Deal Review
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
