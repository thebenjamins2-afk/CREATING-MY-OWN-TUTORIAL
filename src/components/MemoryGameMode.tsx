import React, { useState, useEffect } from 'react';
import { Verb, UserProgress } from '../types';
import { soundFx, speakText } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  Gamepad2,
  RotateCcw,
  Trophy,
  Sparkles,
  Flame,
  Clock,
  Volume2,
} from 'lucide-react';

interface CardItem {
  id: string; // unique card id
  verbId: string;
  text: string;
  type: 'english' | 'spanish';
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryGameModeProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onRewardXp: (amount: number, reason: string) => void;
  onGameWin: () => void;
  soundEnabled: boolean;
}

export const MemoryGameMode: React.FC<MemoryGameModeProps> = ({
  verbs,
  userProgress,
  onRewardXp,
  onGameWin,
  soundEnabled,
}) => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedCards, setFlippedCards] = useState<CardItem[]>([]);
  const [moves, setMoves] = useState(0);
  const [matchesCount, setMatchesCount] = useState(0);
  const [combo, setCombo] = useState(1);
  const [seconds, setSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Initialize new game board with 6 verb pairs (12 cards total)
  const initializeGame = () => {
    const selectedVerbs = [...verbs]
      .sort(() => 0.5 - Math.random())
      .slice(0, 6);

    const generatedCards: CardItem[] = [];

    selectedVerbs.forEach((verb, idx) => {
      // English Card
      generatedCards.push({
        id: `eng_${verb.id}_${idx}`,
        verbId: verb.id,
        text: verb.english,
        type: 'english',
        isFlipped: false,
        isMatched: false,
      });

      // Spanish Card
      generatedCards.push({
        id: `esp_${verb.id}_${idx}`,
        verbId: verb.id,
        text: verb.spanish,
        type: 'spanish',
        isFlipped: false,
        isMatched: false,
      });
    });

    // Shuffle cards
    setCards(generatedCards.sort(() => 0.5 - Math.random()));
    setFlippedCards([]);
    setMoves(0);
    setMatchesCount(0);
    setCombo(1);
    setSeconds(0);
    setTimerActive(true);
    setGameWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, [verbs]);

  // Timer interval
  useEffect(() => {
    let interval: any = null;
    if (timerActive && !gameWon) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, gameWon]);

  const handleCardClick = (clickedCard: CardItem) => {
    if (
      clickedCard.isFlipped ||
      clickedCard.isMatched ||
      flippedCards.length >= 2 ||
      gameWon
    ) {
      return;
    }

    if (soundEnabled) soundFx.play('flip');

    // Play pronunciation if English card
    if (clickedCard.type === 'english') {
      speakText(clickedCard.text, 'en-US', 0.9);
    }

    // Flip card
    const updatedCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    );
    setCards(updatedCards);

    const newFlipped = [...flippedCards, clickedCard];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);

      const [first, second] = newFlipped;

      // Check match
      if (first.verbId === second.verbId) {
        if (soundEnabled) soundFx.play('correct');

        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.verbId === first.verbId ? { ...c, isMatched: true } : c
            )
          );
          setFlippedCards([]);
          
          const currentCombo = combo;
          const nextMatches = matchesCount + 1;
          
          setMatchesCount(nextMatches);
          setCombo((prev) => prev + 1);
          
          onRewardXp(10 * currentCombo, 'Pareja encontrada');

          if (nextMatches === 6) {
            handleWinGame();
          }
        }, 500);
      } else {
        if (soundEnabled) soundFx.play('wrong');
        setCombo(1); // reset combo

        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === first.id || c.id === second.id
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
        }, 1100);
      }
    }
  };

  const handleWinGame = () => {
    setGameWon(true);
    setTimerActive(false);

    if (soundEnabled) soundFx.play('win');

    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    onRewardXp(50, '¡Victoria en Juego de Memoria!');
    onGameWin();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold shadow-sm backdrop-blur-md">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span>Juego Interactivo de Parejas y Memoria</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white drop-shadow-md">Memoria de Verbos</h2>
        <p className="text-slate-200 text-xs sm:text-sm font-medium">
          Encuentra la pareja correcta del verbo en inglés con su significado en español.
        </p>
      </div>

      {/* Game Stats Bar */}
      <div className="glass-card border border-white/20 rounded-2xl p-4 flex items-center justify-between text-xs sm:text-sm shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2 text-slate-200 font-bold">
          <Clock className="w-4 h-4 text-indigo-300" />
          <span>Tiempo: <strong className="text-white">{seconds}s</strong></span>
        </div>

        <div className="flex items-center gap-2 text-slate-200 font-bold">
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>Movimientos: <strong className="text-white">{moves}</strong></span>
        </div>

        <div className="flex items-center gap-2 text-slate-200 font-bold">
          <Flame className="w-4 h-4 text-pink-300" />
          <span>Combo: <strong className="text-pink-300">{combo}x</strong></span>
        </div>

        <button
          onClick={initializeGame}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition-all"
          title="Reiniciar partida"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {!gameWon ? (
        /* Memory Grid */
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
          {cards.map((card) => {
            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card)}
                className={`h-28 sm:h-32 rounded-2xl border-2 flex items-center justify-center p-3 text-center cursor-pointer transition-all duration-300 select-none shadow-md backdrop-blur-md ${
                  card.isMatched
                    ? 'bg-emerald-500/20 border-emerald-400/40 opacity-60 scale-95 cursor-default'
                    : card.isFlipped
                    ? card.type === 'english'
                      ? 'bg-indigo-500/40 border-white/40 text-white font-black text-sm sm:text-base shadow-lg'
                      : 'bg-purple-500/40 border-white/40 text-emerald-200 font-black text-sm sm:text-base shadow-lg'
                    : 'glass hover:bg-white/20 border-white/20'
                }`}
              >
                {card.isFlipped || card.isMatched ? (
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase font-extrabold text-slate-200">
                      {card.type === 'english' ? '🇬🇧 Inglés' : '🇪🇸 Español'}
                    </span>
                    <span className="block leading-tight drop-shadow-xs">{card.text}</span>
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-indigo-200 font-black text-lg shadow-sm">
                    ?
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Victory Screen */
        <div className="glass-card rounded-3xl border border-white/25 p-8 text-center space-y-6 shadow-2xl animate-fadeIn backdrop-blur-2xl">
          <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-amber-300 mx-auto shadow-inner">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-black text-white">¡Victoria en el Juego de Memoria! 🎉</h3>
            <p className="text-slate-200 text-sm">
              Completaste el juego en <strong className="text-amber-300">{seconds} segundos</strong> y{' '}
              <strong className="text-amber-300">{moves} movimientos</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 max-w-sm mx-auto text-indigo-100 text-xs font-bold">
            ⚡ Ganaste +50 XP adicionales por memoria perfecta.
          </div>

          <button
            onClick={initializeGame}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-sm inline-flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 border border-white/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Jugar Otra Partida</span>
          </button>
        </div>
      )}
    </div>
  );
};
