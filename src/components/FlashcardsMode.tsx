import React, { useState, useEffect } from 'react';
import { Verb, UserProgress } from '../types';
import { speakText, soundFx } from '../utils/audio';
import { getVerbPhonetic } from '../utils/phoneticMap';
import { VerbIllustration } from './VerbIllustration';
import {
  RotateCcw,
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Shuffle,
  BookOpen,
  Award,
  Layers,
  Send,
  Edit3,
  Zap,
  Check,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

interface FlashcardsModeProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onRewardXp: (amount: number, reason: string) => void;
  onMasterVerb: (verbId: string) => void;
  soundEnabled: boolean;
}

export const FlashcardsMode: React.FC<FlashcardsModeProps> = ({
  verbs: initialVerbs,
  userProgress,
  onRewardXp,
  onMasterVerb,
  soundEnabled,
}) => {
  const [deck, setDeck] = useState<Verb[]>(initialVerbs);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeTab, setActiveTab] = useState<'card' | 'unscramble' | 'custom'>('card');
  const [scoreCount, setScoreCount] = useState({ remembered: 0, needPractice: 0 });
  const [completed, setCompleted] = useState(false);

  // Sound & Speech settings
  const [speechSpeed, setSpeechSpeed] = useState<number>(0.9);
  const [autoPlayOnFlip, setAutoPlayOnFlip] = useState<boolean>(true);

  // Unscramble state
  const [scrambledBlocks, setScrambledBlocks] = useState<string[]>([]);
  const [selectedBlockIndices, setSelectedBlockIndices] = useState<number[]>([]);
  const [unscrambleSuccess, setUnscrambleSuccess] = useState<boolean>(false);

  // Custom sentence state
  const [customSentence, setCustomSentence] = useState<string>('');
  const [customSubmitted, setCustomSubmitted] = useState<boolean>(false);

  const currentVerb = deck[currentIndex];

  useEffect(() => {
    setDeck(initialVerbs);
    setCurrentIndex(0);
    setIsFlipped(false);
    setActiveTab('card');
    setScoreCount({ remembered: 0, needPractice: 0 });
    setCompleted(false);
  }, [initialVerbs]);

  // Reset interactive states on verb index change
  useEffect(() => {
    if (!currentVerb) return;
    setIsFlipped(false);
    setActiveTab('card');
    setCustomSentence('');
    setCustomSubmitted(false);
    setUnscrambleSuccess(false);
    setSelectedBlockIndices([]);

    // Prepare scrambled sentence blocks from example sentence
    const words = currentVerb.exampleEn.split(' ');
    // Shuffle words deterministically for this verb
    const shuffled = [...words].sort(() => 0.5 - Math.random());
    setScrambledBlocks(shuffled);
  }, [currentIndex, currentVerb]);

  const handleShuffleDeck = () => {
    if (soundEnabled) soundFx.play('flip');
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
  };

  const handleCardClick = () => {
    if (soundEnabled) soundFx.play('flip');
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);

    if (nextFlipped && autoPlayOnFlip && currentVerb) {
      speakText(currentVerb.english, 'en-US', speechSpeed);
    }
  };

  const handlePlayAudio = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    speakText(text, 'en-US', speechSpeed);
  };

  // Block tapping for unscramble game
  const handleTapBlock = (index: number) => {
    if (selectedBlockIndices.includes(index) || unscrambleSuccess) return;
    if (soundEnabled) soundFx.play('flip');

    const nextSelected = [...selectedBlockIndices, index];
    setSelectedBlockIndices(nextSelected);

    // Check if sentence is complete
    if (nextSelected.length === scrambledBlocks.length) {
      const builtSentence = nextSelected.map((i) => scrambledBlocks[i]).join(' ');
      if (builtSentence === currentVerb.exampleEn) {
        setUnscrambleSuccess(true);
        if (soundEnabled) soundFx.play('correct');
        onRewardXp(15, `Oración Ordenada: ${currentVerb.english}`);
        speakText(currentVerb.exampleEn, 'en-US', speechSpeed);
      } else {
        if (soundEnabled) soundFx.play('wrong');
      }
    }
  };

  const handleResetBlocks = () => {
    if (soundEnabled) soundFx.play('flip');
    setSelectedBlockIndices([]);
    setUnscrambleSuccess(false);
  };

  // Submit custom sentence
  const handleCustomSentenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSentence.trim() || customSubmitted) return;

    const lowerInput = customSentence.toLowerCase();
    const verbLower = currentVerb.english.toLowerCase();
    const hasVerb = lowerInput.includes(verbLower);

    setCustomSubmitted(true);
    if (hasVerb) {
      if (soundEnabled) soundFx.play('win');
      onRewardXp(20, `Oración Creada: ${currentVerb.english}`);
    } else {
      if (soundEnabled) soundFx.play('wrong');
    }
  };

  const handleSelfCheck = (remembered: boolean) => {
    if (soundEnabled) {
      soundFx.play(remembered ? 'correct' : 'wrong');
    }

    if (remembered) {
      setScoreCount((prev) => ({ ...prev, remembered: prev.remembered + 1 }));
      onRewardXp(15, `Memoria: ${currentVerb.english}`);
      onMasterVerb(currentVerb.id);
    } else {
      setScoreCount((prev) => ({ ...prev, needPractice: prev.needPractice + 1 }));
    }

    // Advance to next card
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
      if (soundEnabled) soundFx.play('win');
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setScoreCount({ remembered: 0, needPractice: 0 });
    setCompleted(false);
  };

  if (!currentVerb) return null;

  const phonetic = getVerbPhonetic(currentVerb.english);
  const builtSentenceText = selectedBlockIndices.map((i) => scrambledBlocks[i]).join(' ');

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Header Info */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-2xl text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold shadow-sm backdrop-blur-md">
          <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
          <span>Tarjetas + Retos Interactivos de Oraciones A2</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md">
          Aprende Verbos y Construye Oraciones
        </h2>
        <p className="text-slate-200 text-xs sm:text-sm font-medium">
          Estudia la tarjeta con audio y fonética, luego completa el reto interactivo para ordenar o escribir la instrucción.
        </p>

        {/* Action controls row: Shuffle & Sound Preferences */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
          <button
            onClick={handleShuffleDeck}
            className="px-3.5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold flex items-center gap-2 transition-all shadow-md border border-white/20"
          >
            <Shuffle className="w-4 h-4" />
            <span>🔀 Mezclar Tarjetas</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoPlayOnFlip(!autoPlayOnFlip)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                autoPlayOnFlip
                  ? 'bg-emerald-500/30 border-emerald-400/50 text-emerald-200'
                  : 'bg-white/10 border-white/15 text-slate-300'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{autoPlayOnFlip ? '🔊 Auto-Audio' : '🔇 Audio Manual'}</span>
            </button>

            <button
              onClick={() => setSpeechSpeed(speechSpeed === 0.9 ? 0.7 : 0.9)}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-indigo-200 font-extrabold hover:bg-white/20"
            >
              {speechSpeed === 0.9 ? 'Velocidad: 1.0x' : 'Velocidad: 0.7x 🐢'}
            </button>
          </div>
        </div>
      </div>

      {!completed ? (
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>
              Tarjeta <strong className="text-white">{currentIndex + 1}</strong> de{' '}
              <strong className="text-white">{deck.length}</strong>
            </span>
            <div className="flex items-center gap-3">
              <span className="text-emerald-300 font-extrabold">
                ✓ Recordadas: {scoreCount.remembered}
              </span>
              <span className="text-amber-300 font-extrabold">
                ✗ A repasar: {scoreCount.needPractice}
              </span>
            </div>
          </div>

          <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden border border-white/10">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300 shadow-md"
              style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
            />
          </div>

          {/* Mode Switcher Tabs for Card vs Interactive Challenge */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/60 border border-white/15 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('card')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'card'
                  ? 'bg-indigo-600 text-white shadow-md border border-white/20'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Layers className="w-4 h-4 text-indigo-300" />
              <span>🎴 Tarjeta</span>
            </button>

            <button
              onClick={() => setActiveTab('unscramble')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'unscramble'
                  ? 'bg-purple-600 text-white shadow-md border border-white/20'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>🧩 Ordenar Oración</span>
            </button>

            <button
              onClick={() => setActiveTab('custom')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
                activeTab === 'custom'
                  ? 'bg-emerald-600 text-white shadow-md border border-white/20'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Edit3 className="w-4 h-4 text-emerald-300" />
              <span>✍️ Crear Oración</span>
            </button>
          </div>

          {/* TAB 1: Classic Flashcard View */}
          {activeTab === 'card' && (
            <div
              onClick={handleCardClick}
              className="w-full min-h-[380px] rounded-3xl glass-card border border-white/25 p-6 sm:p-8 shadow-2xl hover:border-white/40 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group select-none backdrop-blur-2xl"
            >
              {/* Top Bar on Card */}
              <div className="flex items-center justify-between w-full z-10">
                <span className="text-xs uppercase font-extrabold tracking-wider px-3 py-1 rounded-xl bg-white/15 border border-white/20 text-indigo-200 shadow-sm">
                  {currentVerb.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handlePlayAudio(currentVerb.english, e)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-500 text-white hover:bg-indigo-400 transition-all shadow-md border border-white/20 font-bold text-xs flex items-center gap-1.5"
                    title="Escuchar pronunciación"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Escuchar</span>
                  </button>
                </div>
              </div>

              {/* Front vs Back Content */}
              {!isFlipped ? (
                <div className="my-auto text-center space-y-5 py-4">
                  <div className="flex justify-center">
                    <VerbIllustration key={currentVerb.id} verb={currentVerb} size="lg" />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs uppercase tracking-widest text-indigo-200 font-black">
                      Palabra en Inglés
                    </div>
                    <div className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                      {currentVerb.english}
                    </div>
                    <div className="text-sm font-mono text-indigo-300 font-bold">
                      {phonetic}
                    </div>
                  </div>

                  {currentVerb.phrasalVerb && (
                    <span className="inline-block px-3 py-1 text-xs font-extrabold bg-purple-400/20 border border-purple-400/30 text-purple-200 rounded-full">
                      ✨ Phrasal Verb (Verbo compuesto)
                    </span>
                  )}

                  <div className="text-xs text-slate-300 flex items-center justify-center gap-1.5 pt-2 font-medium">
                    <RotateCcw className="w-3.5 h-3.5 text-indigo-300" />
                    <span>Toca la tarjeta para ver la traducción y ejemplo</span>
                  </div>
                </div>
              ) : (
                <div className="my-auto text-center space-y-5 animate-fadeIn py-4">
                  <div className="flex justify-center">
                    <VerbIllustration key={currentVerb.id + '-back'} verb={currentVerb} size="md" />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs uppercase tracking-widest text-emerald-300 font-black">
                      Traducción al Español
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-emerald-300 drop-shadow-md">
                      {currentVerb.spanish}
                    </div>
                    <div className="text-xs font-mono text-indigo-200 font-semibold">
                      Pronunciación: {phonetic}
                    </div>
                  </div>

                  {/* Example sentence box */}
                  <div className="bg-slate-950/40 backdrop-blur rounded-2xl p-4 border border-white/15 space-y-2 max-w-lg mx-auto text-left relative">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase text-indigo-300 tracking-wider">
                        Ejemplo de Uso en Tutorial:
                      </span>
                      <button
                        onClick={(e) => handlePlayAudio(currentVerb.exampleEn, e)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-indigo-200 transition-all border border-white/15"
                        title="Escuchar oración completa"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-extrabold text-white">
                      "{currentVerb.exampleEn}"
                    </p>
                    <p className="text-xs text-slate-300 italic font-medium">
                      "{currentVerb.exampleEs}"
                    </p>
                  </div>
                </div>
              )}

              <div className="text-center text-[11px] text-slate-300 font-medium z-10">
                Categoría: <span className="font-bold text-white capitalize">{currentVerb.category}</span> • Nivel: <span className="font-bold text-white capitalize">{currentVerb.level}</span>
              </div>
            </div>
          )}

          {/* TAB 2: Unscramble Sentence Challenge */}
          {activeTab === 'unscramble' && (
            <div className="w-full min-h-[380px] rounded-3xl glass-card border border-white/25 p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 backdrop-blur-2xl animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-yellow-300 tracking-wider flex items-center gap-1.5">
                  <Zap className="w-4 h-4" />
                  Reto: Ordena la Instrucción con "{currentVerb.english}"
                </span>
                <button
                  onClick={() => handlePlayAudio(currentVerb.exampleEn)}
                  className="px-2.5 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-200 text-xs font-bold flex items-center gap-1 border border-white/15"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Pista
                </button>
              </div>

              <div className="space-y-4 text-center my-auto">
                <div className="text-xs text-slate-300 font-medium">
                  Traducción objetivo: <strong className="text-emerald-300 font-bold">"{currentVerb.exampleEs}"</strong>
                </div>

                {/* Assembled Sentence Display */}
                <div className="min-h-[60px] p-4 rounded-2xl bg-slate-950/50 border border-white/20 flex flex-wrap items-center justify-center gap-2 shadow-inner">
                  {selectedBlockIndices.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">Toca los bloques abajo para armar la oración...</span>
                  ) : (
                    selectedBlockIndices.map((idx, pos) => (
                      <span
                        key={pos}
                        className="px-3 py-1.5 rounded-xl bg-indigo-600/80 border border-indigo-400/50 text-white text-sm font-extrabold shadow-sm animate-fadeIn"
                      >
                        {scrambledBlocks[idx]}
                      </span>
                    ))
                  )}
                </div>

                {/* Scrambled Word Blocks */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  {scrambledBlocks.map((block, idx) => {
                    const isSelected = selectedBlockIndices.includes(idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleTapBlock(idx)}
                        disabled={isSelected || unscrambleSuccess}
                        className={`px-3.5 py-2 rounded-xl text-sm font-extrabold transition-all border shadow-md ${
                          isSelected
                            ? 'bg-slate-800/40 border-slate-700/50 text-slate-500 cursor-not-allowed opacity-40 scale-95'
                            : 'bg-white/15 border-white/25 text-white hover:bg-white/25 hover:border-white/40 active:scale-95'
                        }`}
                      >
                        {block}
                      </button>
                    );
                  })}
                </div>

                {/* Success Banner */}
                {unscrambleSuccess ? (
                  <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-sm font-black flex items-center justify-center gap-2 animate-bounce">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <span>¡Excelente! Oración ordenada perfectamente (+15 XP)</span>
                  </div>
                ) : (
                  selectedBlockIndices.length === scrambledBlocks.length && (
                    <div className="p-3 rounded-2xl bg-amber-500/20 border border-amber-400/50 text-amber-200 text-xs font-bold">
                      Casi... Revisa el orden de las palabras e intentalo de nuevo.
                    </div>
                  )
                )}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={handleResetBlocks}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center gap-1.5 border border-white/15"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar Bloques</span>
                </button>

                <span className="text-[11px] text-slate-300 italic">
                  Verbo objetivo: <strong className="text-white capitalize">{currentVerb.english}</strong>
                </span>
              </div>
            </div>
          )}

          {/* TAB 3: Custom Sentence Builder */}
          {activeTab === 'custom' && (
            <div className="w-full min-h-[380px] rounded-3xl glass-card border border-white/25 p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 backdrop-blur-2xl animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-emerald-300 tracking-wider flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4" />
                  Crea tu propia Instrucción con "{currentVerb.english}"
                </span>
                <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Práctica A2
                </span>
              </div>

              <form onSubmit={handleCustomSentenceSubmit} className="space-y-4 my-auto">
                <p className="text-xs text-slate-200 font-medium">
                  Escribe una instrucción u orden corta en inglés que contenga el verbo <strong className="text-emerald-300 font-bold capitalize">"{currentVerb.english}"</strong> (Ej: <em>"First, {currentVerb.english} the ingredients gently."</em>)
                </p>

                <div className="relative">
                  <textarea
                    value={customSentence}
                    onChange={(e) => {
                      setCustomSentence(e.target.value);
                      setCustomSubmitted(false);
                    }}
                    placeholder={`Escribe aquí tu oración usando "${currentVerb.english}"...`}
                    rows={3}
                    className="w-full p-4 rounded-2xl bg-slate-950/60 border border-white/20 text-white placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-emerald-400/80 transition-all"
                  />
                </div>

                {/* Real-time Checklist */}
                <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                  <div className={`p-2 rounded-xl border flex items-center gap-1.5 ${
                    customSentence.toLowerCase().includes(currentVerb.english.toLowerCase())
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-slate-900/40 border-white/10 text-slate-400'
                  }`}>
                    <Check className="w-3.5 h-3.5" />
                    <span>Contiene "{currentVerb.english}"</span>
                  </div>

                  <div className={`p-2 rounded-xl border flex items-center gap-1.5 ${
                    customSentence.trim().length > 10
                      ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                      : 'bg-slate-900/40 border-white/10 text-slate-400'
                  }`}>
                    <Check className="w-3.5 h-3.5" />
                    <span>Longitud adecuada</span>
                  </div>
                </div>

                {customSubmitted && (
                  <div className={`p-3.5 rounded-2xl border text-xs font-extrabold flex items-center gap-2 ${
                    customSentence.toLowerCase().includes(currentVerb.english.toLowerCase())
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                      : 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  }`}>
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      {customSentence.toLowerCase().includes(currentVerb.english.toLowerCase())
                        ? '¡Excelente trabajo! Has aplicado el verbo correctamente (+20 XP)'
                        : `Asegúrate de incluir la palabra "${currentVerb.english}" en tu oración.`}
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!customSentence.trim()}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Verificar e Entregar Oración</span>
                </button>
              </form>

              <div className="text-center text-[11px] text-slate-300">
                Ejemplo de guía: <span className="italic text-white">"{currentVerb.exampleEn}"</span>
              </div>
            </div>
          )}

          {/* Self Check buttons */}
          {isFlipped || activeTab !== 'card' ? (
            <div className="grid grid-cols-2 gap-4 animate-fadeIn">
              <button
                onClick={() => handleSelfCheck(false)}
                className="py-3.5 px-4 rounded-2xl glass hover:bg-white/20 border border-white/20 text-amber-300 font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <XCircle className="w-5 h-5 text-amber-400" />
                <span>Necesito repasar ❌</span>
              </button>

              <button
                onClick={() => handleSelfCheck(true)}
                className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/30 border border-white/20"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>¡Lo sabía! (+15 XP) ✓</span>
              </button>
            </div>
          ) : (
            <div className="text-center text-xs text-slate-300 italic font-medium">
              Voltea la tarjeta o completa el reto interactivo para calificar tu dominio.
            </div>
          )}
        </div>
      ) : (
        /* Completion Screen */
        <div className="glass-card rounded-3xl border border-white/25 p-8 text-center space-y-6 shadow-2xl animate-fadeIn backdrop-blur-2xl">
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-indigo-300 mx-auto shadow-inner">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white">¡Sesión Interactiva Completada! 🎉</h3>
            <p className="text-slate-200 text-sm font-medium">
              Has repasado un total de {deck.length} tarjetas combinando estudio de fonética y retos de oraciones.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/15">
              <div className="text-2xl font-black text-emerald-300">{scoreCount.remembered}</div>
              <div className="text-xs text-slate-300 font-medium">Verbos Recordados</div>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/15">
              <div className="text-2xl font-black text-amber-300">{scoreCount.needPractice}</div>
              <div className="text-xs text-slate-300 font-medium">Para Repasar</div>
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-extrabold text-sm inline-flex items-center gap-2 transition-all shadow-lg border border-white/20"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practicar de Nuevo</span>
          </button>
        </div>
      )}
    </div>
  );
};

