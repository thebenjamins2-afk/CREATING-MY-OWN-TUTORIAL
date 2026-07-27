import React, { useState } from 'react';
import { Verb, ExerciseItem, UserProgress } from '../types';
import { EXERCISE_BANK } from '../data/grammarData';
import { soundFx, speakText } from '../utils/audio';
import {
  Edit3,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Volume2,
  RotateCcw,
  Award,
} from 'lucide-react';

interface WritingPracticeModeProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onRewardXp: (amount: number, reason: string) => void;
  soundEnabled: boolean;
}

export const WritingPracticeMode: React.FC<WritingPracticeModeProps> = ({
  verbs,
  userProgress,
  onRewardXp,
  soundEnabled,
}) => {
  const [mode, setMode] = useState<'verbs' | 'grammar'>('verbs');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    message?: string;
  }>({ status: 'idle' });
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Filter verbs for active practice session (take 10)
  const currentVerbList = verbs.slice(0, 15);
  const currentVerb = currentVerbList[currentIndex];

  // Grammar exercises
  const currentExercise = EXERCISE_BANK[currentIndex % EXERCISE_BANK.length];

  const handleCheckVerbAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const normalizedInput = userInput.trim().toLowerCase();
    const normalizedCorrect = currentVerb.english.trim().toLowerCase();

    if (normalizedInput === normalizedCorrect) {
      if (soundEnabled) soundFx.play('correct');
      setFeedback({ status: 'correct', message: '¡Excelente! Ortografía perfecta.' });
      setScore((prev) => prev + 1);
      onRewardXp(20, `Escritura: ${currentVerb.english}`);

      setTimeout(() => {
        if (currentIndex + 1 < currentVerbList.length) {
          setCurrentIndex((prev) => prev + 1);
          setUserInput('');
          setShowHint(false);
          setFeedback({ status: 'idle' });
        } else {
          setCompleted(true);
          if (soundEnabled) soundFx.play('win');
        }
      }, 1200);
    } else {
      if (soundEnabled) soundFx.play('wrong');
      setFeedback({
        status: 'wrong',
        message: `Incorrecto. La respuesta correcta es "${currentVerb.english}".`,
      });
    }
  };

  const handleCheckGrammarOption = (option: string) => {
    if (option.toLowerCase() === currentExercise.correctAnswer.toLowerCase()) {
      if (soundEnabled) soundFx.play('correct');
      setFeedback({ status: 'correct', message: currentExercise.explanation });
      setScore((prev) => prev + 1);
      onRewardXp(20, 'Ejercicio Gramatical');

      setTimeout(() => {
        if (currentIndex + 1 < EXERCISE_BANK.length) {
          setCurrentIndex((prev) => prev + 1);
          setFeedback({ status: 'idle' });
        } else {
          setCompleted(true);
          if (soundEnabled) soundFx.play('win');
        }
      }, 1500);
    } else {
      if (soundEnabled) soundFx.play('wrong');
      setFeedback({
        status: 'wrong',
        message: `Inténtalo de nuevo. Pista: ${currentExercise.explanation}`,
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setUserInput('');
    setShowHint(false);
    setFeedback({ status: 'idle' });
    setScore(0);
    setCompleted(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Tab Switcher */}
      <div className="flex items-center justify-center p-1.5 glass rounded-2xl border border-white/20">
        <button
          onClick={() => {
            setMode('verbs');
            handleRestart();
          }}
          className={`flex-1 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
            mode === 'verbs'
              ? 'bg-white/25 text-white border border-white/30 shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          Escribir Verbos (Ortografía)
        </button>
        <button
          onClick={() => {
            setMode('grammar');
            handleRestart();
          }}
          className={`flex-1 py-2.5 text-xs font-extrabold rounded-xl transition-all ${
            mode === 'grammar'
              ? 'bg-white/25 text-white border border-white/30 shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-white/10'
          }`}
        >
          Ejercicios del PDF (Gramática)
        </button>
      </div>

      {!completed ? (
        <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
          {/* Progress row */}
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              Pregunta <strong className="text-white">{currentIndex + 1}</strong> de{' '}
              <strong className="text-white">
                {mode === 'verbs' ? currentVerbList.length : EXERCISE_BANK.length}
              </strong>
            </span>
            <span className="text-indigo-300 font-extrabold">Aciertos: {score}</span>
          </div>

          {mode === 'verbs' && currentVerb ? (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200">
                  {currentVerb.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md">
                  ¿Cómo se escribe "{currentVerb.spanish}" en inglés?
                </h3>
                <p className="text-slate-200 text-xs font-medium">
                  Escribe la respuesta en minúsculas y presiona Enter.
                </p>
              </div>

              {/* Form Input */}
              <form onSubmit={handleCheckVerbAnswer} className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Escribe el verbo en inglés..."
                    disabled={feedback.status === 'correct'}
                    className="glass-input w-full px-4 py-3.5 rounded-2xl text-lg font-bold text-white placeholder-slate-300 focus:outline-none transition-all"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => speakText(currentVerb.english, 'en-US', 0.9)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-indigo-500/30 text-indigo-200 hover:bg-indigo-500 hover:text-white transition-all border border-white/15"
                    title="Pista de sonido"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowHint(!showHint)}
                    className="text-xs text-indigo-300 hover:underline flex items-center gap-1 font-bold"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Ocultar pista' : 'Ver primera letra'}</span>
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm transition-all shadow-md border border-white/20"
                  >
                    Verificar Respuesta
                  </button>
                </div>

                {showHint && (
                  <div className="p-3.5 rounded-2xl bg-white/10 text-xs text-indigo-200 border border-white/15 backdrop-blur-md">
                    💡 Pista: Empieza con <strong>"{currentVerb.english.charAt(0).toUpperCase()}"</strong> y tiene {currentVerb.english.length} letras.
                  </div>
                )}
              </form>

              {/* Feedback Message */}
              {feedback.status !== 'idle' && (
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-3 animate-fadeIn backdrop-blur-md ${
                    feedback.status === 'correct'
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                  }`}
                >
                  {feedback.status === 'correct' ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-300 shrink-0" />
                  )}
                  <span className="text-sm font-bold">{feedback.message}</span>
                </div>
              )}
            </div>
          ) : (
            /* Grammar Exercises Mode */
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-400/20 border border-purple-400/30 text-purple-200">
                  Paso {currentExercise.stepId} del PDF
                </span>
                <h3 className="text-xl font-black text-white drop-shadow-sm">
                  {currentExercise.promptEs}
                </h3>
                <div className="p-4 rounded-2xl bg-slate-950/40 backdrop-blur border border-white/15 font-mono text-lg text-indigo-100">
                  {currentExercise.sentenceWithBlank}
                </div>
              </div>

              {currentExercise.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentExercise.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCheckGrammarOption(opt)}
                      className="p-3.5 rounded-2xl glass hover:bg-white/20 border border-white/15 text-left font-extrabold text-white text-sm transition-all shadow-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {feedback.status !== 'idle' && (
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-3 animate-fadeIn backdrop-blur-md ${
                    feedback.status === 'correct'
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400/40 text-rose-200'
                  }`}
                >
                  {feedback.status === 'correct' ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-300 shrink-0" />
                  )}
                  <span className="text-sm font-bold">{feedback.message}</span>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Completion screen */
        <div className="glass-card rounded-3xl border border-white/20 p-8 text-center space-y-6 shadow-2xl backdrop-blur-2xl">
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-indigo-300 mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">¡Práctica Finalizada! 🎉</h3>
            <p className="text-slate-200 text-sm">
              Conseguiste {score} aciertos en esta ronda de práctica.
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm inline-flex items-center gap-2 transition-all shadow-lg border border-white/20"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Volver a Practicar</span>
          </button>
        </div>
      )}
    </div>
  );
};
