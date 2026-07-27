import React, { useState, useEffect } from 'react';
import { Verb, UserProgress } from '../types';
import { speakText, soundFx } from '../utils/audio';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Play,
  VolumeX,
} from 'lucide-react';

interface ListeningPracticeModeProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onRewardXp: (amount: number, reason: string) => void;
  soundEnabled: boolean;
}

export const ListeningPracticeMode: React.FC<ListeningPracticeModeProps> = ({
  verbs,
  userProgress,
  onRewardXp,
  soundEnabled,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<Verb[]>([]);
  const [speechSpeed, setSpeechSpeed] = useState<number>(0.9);
  const [feedback, setFeedback] = useState<{
    status: 'idle' | 'correct' | 'wrong';
    selectedId?: string;
  }>({ status: 'idle' });
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const practiceSet = verbs.slice(0, 12);
  const currentVerb = practiceSet[currentIndex];

  // Prepare 4 options including the correct verb
  useEffect(() => {
    if (!currentVerb) return;

    const wrongOptions = verbs
      .filter((v) => v.id !== currentVerb.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);

    const allOptions = [currentVerb, ...wrongOptions].sort(
      () => 0.5 - Math.random()
    );
    setOptions(allOptions);
    setFeedback({ status: 'idle' });

    // Auto play target verb audio
    setTimeout(() => {
      speakText(currentVerb.english, 'en-US', speechSpeed);
    }, 300);
  }, [currentIndex, currentVerb, speechSpeed]);

  const handlePlayAudio = (rate = speechSpeed) => {
    if (currentVerb) {
      speakText(currentVerb.english, 'en-US', rate);
    }
  };

  const handleSelectOption = (selected: Verb) => {
    if (feedback.status !== 'idle') return;

    if (selected.id === currentVerb.id) {
      if (soundEnabled) soundFx.play('correct');
      setFeedback({ status: 'correct', selectedId: selected.id });
      setScore((prev) => prev + 1);
      onRewardXp(15, `Escucha: ${currentVerb.english}`);

      setTimeout(() => {
        if (currentIndex + 1 < practiceSet.length) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setCompleted(true);
          if (soundEnabled) soundFx.play('win');
        }
      }, 1200);
    } else {
      if (soundEnabled) soundFx.play('wrong');
      setFeedback({ status: 'wrong', selectedId: selected.id });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setCompleted(false);
    setFeedback({ status: 'idle' });
  };

  if (!currentVerb) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold shadow-sm backdrop-blur-md">
          <Volume2 className="w-3.5 h-3.5 text-indigo-300" />
          <span>Práctica Auditiva & Pronunciación</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md">Prueba de Oído</h2>
        <p className="text-slate-200 text-xs sm:text-sm font-medium">
          Escucha con atención el audio y selecciona el verbo correcto correspondiente.
        </p>
      </div>

      {!completed ? (
        <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
          {/* Progress row */}
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              Verbo <strong className="text-white">{currentIndex + 1}</strong> de{' '}
              <strong className="text-white">{practiceSet.length}</strong>
            </span>
            <span className="text-indigo-300 font-extrabold">Puntuación: {score}</span>
          </div>

          {/* Big Audio Player Box */}
          <div className="bg-slate-950/40 backdrop-blur rounded-3xl p-8 border border-white/20 text-center space-y-4 shadow-inner">
            <div className="text-xs uppercase font-extrabold text-indigo-200 tracking-wider">
              Toca para volver a escuchar
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => handlePlayAudio(0.9)}
                className="w-20 h-20 rounded-3xl bg-indigo-500 hover:bg-indigo-400 text-white flex items-center justify-center shadow-lg shadow-indigo-500/40 transition-transform active:scale-95 border border-white/20"
                title="Escuchar velocidad normal"
              >
                <Volume2 className="w-10 h-10 animate-pulse" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-300 pt-2">
              <button
                onClick={() => handlePlayAudio(0.7)}
                className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-indigo-200 font-bold transition-all"
              >
                🐢 Escuchar Lento (0.7x)
              </button>
              <button
                onClick={() => handlePlayAudio(0.9)}
                className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 font-bold transition-all"
              >
                ⚡ Velocidad Normal
              </button>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt) => {
              const isSelected = feedback.selectedId === opt.id;
              const isCorrectOpt = opt.id === currentVerb.id;

              let btnStyle = 'glass hover:bg-white/20 border border-white/15 text-white';

              if (feedback.status !== 'idle') {
                if (isCorrectOpt) {
                  btnStyle = 'bg-emerald-500/30 border-emerald-400/50 text-emerald-100 font-bold';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-500/30 border-rose-400/50 text-rose-100 font-bold';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt)}
                  disabled={feedback.status !== 'idle'}
                  className={`p-4 rounded-2xl border text-left transition-all ${btnStyle}`}
                >
                  <div className="text-base font-black tracking-tight drop-shadow-xs">{opt.english}</div>
                  <div className="text-xs text-slate-300 font-medium mt-0.5">{opt.spanish}</div>
                </button>
              );
            })}
          </div>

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
              <div className="text-sm">
                <span className="font-bold">
                  {feedback.status === 'correct'
                    ? '¡Correcto!'
                    : `Incorrecto. El verbo era "${currentVerb.english}" (${currentVerb.spanish}).`}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Completion Screen */
        <div className="glass-card rounded-3xl border border-white/20 p-8 text-center space-y-6 shadow-2xl backdrop-blur-2xl">
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-indigo-300 mx-auto">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">¡Prueba Auditiva Completada! 🎧</h3>
            <p className="text-slate-200 text-sm">
              Identificaste {score} de {practiceSet.length} verbos correctamente.
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm inline-flex items-center gap-2 transition-all shadow-lg border border-white/20"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Intentar de Nuevo</span>
          </button>
        </div>
      )}
    </div>
  );
};
