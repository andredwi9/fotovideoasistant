import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  History,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { QuizAttemptRecord, QuizQuestion } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { scoreQuizAttempt, shuffleQuestions } from '../utils/calculations';
import { GuideVisualDiagram } from './VisualDiagrams';

interface InteractiveQuizProps {
  quizHistory: QuizAttemptRecord[];
  onBack: () => void;
  onSaveAttempt: (record: QuizAttemptRecord) => void;
}

type QuizCategoryFilter = 'Semua' | 'Fotografi' | 'Videografi';

export function InteractiveQuiz({
  quizHistory,
  onBack,
  onSaveAttempt,
}: InteractiveQuizProps) {
  const [stage, setStage] = useState<'setup' | 'playing' | 'result'>('setup');
  const [category, setCategory] = useState<QuizCategoryFilter>('Semua');
  const [questionCount, setQuestionCount] = useState(10);

  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const startQuiz = (cat: QuizCategoryFilter = category, count: number = questionCount) => {
    const pool =
      cat === 'Semua'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.category === cat);
    const randomized = shuffleQuestions(pool).slice(0, Math.min(count, pool.length));
    setActiveQuestions(randomized);
    setCurrentIdx(0);
    setAnswers({});
    setSelectedOption(null);
    setStage('playing');
  };

  const currentQuestion = activeQuestions[currentIdx];

  const handleChooseOption = (optionIndex: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      const scored = scoreQuizAttempt(activeQuestions, answers);
      const record: QuizAttemptRecord = {
        id: `quiz-${Date.now()}`,
        createdAt: new Date().toISOString(),
        category,
        totalQuestions: scored.total,
        correctCount: scored.correct,
        score: scored.score,
      };
      onSaveAttempt(record);
      setStage('result');
    }
  };

  const resultSummary = scoreQuizAttempt(activeQuestions, answers);

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
            Quiz Interaktif
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Bank 30 soal (15 Fotografi &amp; 15 Videografi) · Pilihan Ganda, Benar/Salah, Studi Kasus &amp; Analisis Gambar
          </p>
        </div>
      </div>

      {/* ================= STAGE 1: SETUP ================= */}
      {stage === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#082B40] dark:text-white">
                Atur Sesi Kuis Anda
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Soal diacak otomatis setiap kali Anda memulai, lengkap dengan umpan balik dan penjelasan langsung.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Pilih Kategori Materi
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    ['Semua', 'Semua (30 Soal)'],
                    ['Fotografi', 'Fotografi (15 Soal)'],
                    ['Videografi', 'Videografi (15 Soal)'],
                  ] as [QuizCategoryFilter, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setCategory(id);
                      if (id !== 'Semua' && questionCount > 15) setQuestionCount(15);
                    }}
                    className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                      category === id
                        ? 'bg-[#005AA9] border-[#005AA9] text-white'
                        : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Jumlah Pertanyaan Acak
              </p>
              <div className="flex flex-wrap gap-2">
                {[5, 10, 15, ...(category === 'Semua' ? [30] : [])].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-mono font-bold border cursor-pointer transition-colors ${
                      questionCount === num
                        ? 'bg-[#005AA9] border-[#005AA9] text-white'
                        : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {num} Soal
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => startQuiz(category, questionCount)}
              className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              Mulai Quiz ({questionCount} Soal Acak)
            </button>
          </section>

          {/* Quiz History */}
          <aside className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
              Riwayat Hasil Quiz ({quizHistory.length})
            </h2>
            {quizHistory.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Belum ada riwayat kuis. Selesaikan satu sesi untuk melihat perkembangan skor Anda.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {quizHistory.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#082B40] dark:text-white">
                        {item.category} · {item.correctCount}/{item.totalQuestions} benar
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <span className="text-lg font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ================= STAGE 2: PLAYING ================= */}
      {stage === 'playing' && currentQuestion && (
        <section className="max-w-3xl mx-auto bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>
                {currentQuestion.category} · {currentQuestion.type}
              </span>
              <span className="font-mono tabular-nums font-semibold">
                Soal {currentIdx + 1} dari {activeQuestions.length}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#005AA9] dark:bg-[#00B4D8] rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / activeQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Optional Illustrative Diagram */}
          {currentQuestion.visualType && (
            <div className="max-w-md mx-auto rounded-xl overflow-hidden">
              <GuideVisualDiagram type={currentQuestion.visualType} />
            </div>
          )}

          <h2 className="text-lg font-bold text-[#082B40] dark:text-white leading-snug">
            {currentQuestion.question}
          </h2>

          {/* Answer Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isAnswered = selectedOption !== null;
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let styleClass =
                'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-[#005AA9] text-[#082B40] dark:text-slate-100';
              if (isAnswered) {
                if (isCorrect) {
                  styleClass =
                    'bg-emerald-50 dark:bg-emerald-950/40 border-[#16A34A] text-emerald-900 dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  styleClass =
                    'bg-red-50 dark:bg-red-950/40 border-[#EF4444] text-red-900 dark:text-red-200';
                } else {
                  styleClass =
                    'bg-slate-50/50 dark:bg-slate-900/30 border-slate-200/60 dark:border-slate-800/60 opacity-65 text-slate-600 dark:text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChooseOption(idx)}
                  className={`w-full text-left min-h-[48px] px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                >
                  <span>
                    <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                    {opt}
                  </span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" aria-label="Benar" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" aria-label="Salah" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {selectedOption !== null && (
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div
                className={`p-4 rounded-xl text-sm ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-950 dark:text-amber-200'
                }`}
              >
                <p className="font-bold mb-1">
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Jawaban Tepat!'
                    : 'Kurang Tepat — Mari Pelajari Penjelasannya:'}
                </p>
                <p className="leading-relaxed">{currentQuestion.explanation}</p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  {currentIdx + 1 < activeQuestions.length ? 'Soal Berikutnya' : 'Lihat Skor Akhir'}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ================= STAGE 3: RESULT ================= */}
      {stage === 'result' && (
        <section className="max-w-2xl mx-auto bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#005AA9]/10 dark:bg-[#00B4D8]/15 text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" aria-hidden="true" />
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Hasil Quiz · Kategori {category}
            </p>
            <div className="text-5xl font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8] mt-1">
              {resultSummary.score}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 mt-2">
              Anda menjawab benar <strong>{resultSummary.correct}</strong> dari{' '}
              <strong>{resultSummary.total}</strong> pertanyaan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm max-w-sm mx-auto">
            {resultSummary.photoTotal > 0 && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <p className="text-slate-500 dark:text-slate-400">Fotografi</p>
                <p className="font-mono font-bold text-[#082B40] dark:text-white mt-0.5">
                  {resultSummary.photoCorrect}/{resultSummary.photoTotal}
                </p>
              </div>
            )}
            {resultSummary.videoTotal > 0 && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <p className="text-slate-500 dark:text-slate-400">Videografi</p>
                <p className="font-mono font-bold text-[#082B40] dark:text-white mt-0.5">
                  {resultSummary.videoCorrect}/{resultSummary.videoTotal}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startQuiz(category, questionCount)}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Retake Quiz
            </button>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-[#082B40] dark:text-white text-sm font-semibold cursor-pointer"
            >
              Ubah Kategori
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
