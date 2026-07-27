import React, { useState } from 'react';
import { Verb, CategoryType, UserProgress } from '../types';
import { speakText, soundFx } from '../utils/audio';
import {
  Search,
  Volume2,
  Star,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Filter,
  Layers,
  Utensils,
  Cpu,
  Sparkles as SparklesIcon,
  Shirt,
  Ruler,
  Smile,
  Printer,
  Compass,
  Shuffle,
} from 'lucide-react';

interface VerbExplorerProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onToggleMastered: (verbId: string) => void;
  onToggleFavorite: (verbId: string) => void;
  onPracticeWithVerb: (verb: Verb) => void;
  soundEnabled: boolean;
}

const CATEGORY_ICONS: Record<CategoryType, React.FC<{ className?: string }>> = {
  cocina: Utensils,
  tecnologia: Cpu,
  limpieza: Shirt,
  manualidades: Ruler,
  personal: Smile,
  oficina: Printer,
  generales: Compass,
  phrasal: SparklesIcon,
};

const CATEGORY_NAMES: Record<CategoryType, string> = {
  cocina: 'Cocina y Recetas',
  tecnologia: 'Tecnología y Apps',
  limpieza: 'Limpieza y Rutina',
  manualidades: 'Manualidades y Ensamblaje',
  personal: 'Cuidado Personal y Fitness',
  oficina: 'Escuela y Oficina',
  generales: 'Generales de Tutorial',
  phrasal: 'Verbos Frasales (Phrasal Verbs)',
};

export const VerbExplorer: React.FC<VerbExplorerProps> = ({
  verbs,
  userProgress,
  onToggleMastered,
  onToggleFavorite,
  onPracticeWithVerb,
  soundEnabled,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [speechSpeed, setSpeechSpeed] = useState<number>(0.9);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>('en-US');
  const [speakingVerbId, setSpeakingVerbId] = useState<string | null>(null);
  const [isShuffled, setIsShuffled] = useState(false);
  const [shuffledSeed, setShuffledSeed] = useState(0);

  const handlePlayAudio = (text: string, verbId: string) => {
    if (soundEnabled) soundFx.play('flip');
    setSpeakingVerbId(verbId);
    speakText(
      text,
      accent,
      speechSpeed,
      () => setSpeakingVerbId(verbId),
      () => setSpeakingVerbId(null)
    );
  };

  const handleToggleShuffle = () => {
    if (soundEnabled) soundFx.play('flip');
    setIsShuffled(!isShuffled);
    setShuffledSeed(Date.now());
  };

  const filteredVerbs = React.useMemo(() => {
    let list = verbs.filter((v) => {
      const matchesSearch =
        v.english.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.spanish.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.exampleEn.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'all' || v.category === selectedCategory;
      const matchesLevel = selectedLevel === 'all' || v.level === selectedLevel;
      const matchesFav = !filterFavorites || userProgress.favoriteVerbIds.includes(v.id);

      return matchesSearch && matchesCategory && matchesLevel && matchesFav;
    });

    if (isShuffled) {
      list = [...list].sort(() => Math.random() - 0.5);
    }
    return list;
  }, [verbs, searchQuery, selectedCategory, selectedLevel, filterFavorites, userProgress.favoriteVerbIds, isShuffled, shuffledSeed]);

  return (
    <div className="space-y-6 pb-12">
      {/* Banner Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-white/20 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold shadow-sm backdrop-blur-md">
            <Layers className="w-3.5 h-3.5" />
            <span>Banco de Verbos Organizado del PDF</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">
            Banco de Verbos & Instrucciones
          </h1>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed drop-shadow-sm font-medium">
            Memoriza, escucha la pronunciación correcta en inglés, explora frases de ejemplo reales y practica la escritura de tus propios tutoriales.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card rounded-2xl p-4 space-y-4 border border-white/20 shadow-xl">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar verbo o palabra en inglés/español..."
              className="glass-input w-full pl-10 pr-4 py-2 rounded-xl text-sm placeholder-slate-300 focus:outline-none transition-all"
            />
          </div>

          {/* Quick Accent & Speed Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end text-xs text-slate-200">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15 backdrop-blur-md">
              <span className="text-slate-300">Acento:</span>
              <button
                onClick={() => setAccent('en-US')}
                className={`px-2 py-0.5 rounded-lg font-bold transition-all ${
                  accent === 'en-US' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-300 hover:text-white'
                }`}
              >
                🇺🇸 US
              </button>
              <button
                onClick={() => setAccent('en-GB')}
                className={`px-2 py-0.5 rounded-lg font-bold transition-all ${
                  accent === 'en-GB' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-300 hover:text-white'
                }`}
              >
                🇬🇧 UK
              </button>
            </div>

            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15 backdrop-blur-md">
              <span className="text-slate-300">Velocidad:</span>
              <button
                onClick={() => setSpeechSpeed(speechSpeed === 0.9 ? 0.7 : 0.9)}
                className="font-bold text-indigo-300 hover:text-indigo-200"
              >
                {speechSpeed === 0.9 ? 'Normal (1.0x)' : 'Lenta (0.7x)'}
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-white/25 text-white border border-white/30 shadow-md'
                : 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
            }`}
          >
            Todos ({verbs.length})
          </button>

          {(Object.keys(CATEGORY_NAMES) as CategoryType[]).map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const isSel = selectedCategory === cat;
            const count = verbs.filter((v) => v.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isSel
                    ? 'bg-white/25 text-white border border-white/30 shadow-md'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15 border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>
                  {CATEGORY_NAMES[cat]} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Additional Filters row */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10 text-xs">
          <button
            onClick={handleToggleShuffle}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border transition-all font-extrabold ${
              isShuffled
                ? 'bg-purple-500/30 border-purple-400/50 text-purple-200 shadow-md'
                : 'bg-white/10 border-white/15 text-slate-200 hover:text-white hover:bg-white/15'
            }`}
            title="Mezclar el orden de los verbos"
          >
            <Shuffle className="w-3.5 h-3.5 text-indigo-300" />
            <span>{isShuffled ? '🔀 Orden Aleatorio (Activo)' : '🔀 Orden Aleatorio'}</span>
          </button>

          <button
            onClick={() => setFilterFavorites(!filterFavorites)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
              filterFavorites
                ? 'bg-amber-400/25 border-amber-400/50 text-amber-300 font-extrabold shadow-md'
                : 'bg-white/10 border-white/15 text-slate-300 hover:text-white hover:bg-white/15'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${filterFavorites ? 'fill-amber-300 text-amber-300' : ''}`} />
            <span>Mis Favoritos ({userProgress.favoriteVerbIds.length})</span>
          </button>

          <div className="flex items-center gap-1.5 text-slate-300">
            <Filter className="w-3.5 h-3.5" />
            <span>Nivel:</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="glass-input rounded-lg px-2.5 py-1 text-slate-100 focus:outline-none"
            >
              <option value="all" className="bg-indigo-950 text-white">Todos los niveles</option>
              <option value="principiante" className="bg-indigo-950 text-white">Principiante</option>
              <option value="intermedio" className="bg-indigo-950 text-white">Intermedio</option>
              <option value="avanzado" className="bg-indigo-950 text-white">Avanzado</option>
            </select>
          </div>

          <div className="ml-auto text-slate-300 text-xs">
            Mostrando <strong className="text-white">{filteredVerbs.length}</strong> verbos
          </div>
        </div>
      </div>

      {/* Verbs Cards Grid */}
      {filteredVerbs.length === 0 ? (
        <div className="text-center py-12 glass-card rounded-3xl border border-white/20 p-8">
          <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-100">No se encontraron verbos</h3>
          <p className="text-slate-300 text-sm mt-1">
            Prueba ajustando los filtros de búsqueda o categoría.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVerbs.map((verb) => {
            const isMastered = userProgress.masteredVerbIds.includes(verb.id);
            const isFavorite = userProgress.favoriteVerbIds.includes(verb.id);
            const CategoryIcon = CATEGORY_ICONS[verb.category] || Compass;
            const isSpeaking = speakingVerbId === verb.id;

            return (
              <div
                key={verb.id}
                className={`glass-card glass-card-hover rounded-3xl p-5 border transition-all relative flex flex-col justify-between ${
                  isMastered
                    ? 'border-emerald-400/50 bg-emerald-950/20 shadow-lg shadow-emerald-950/30'
                    : 'border-white/20 shadow-md'
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-indigo-300">
                        <CategoryIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold tracking-wider uppercase text-slate-300">
                          {verb.category}
                        </span>
                        {verb.phrasalVerb && (
                          <span className="ml-2 px-1.5 py-0.5 text-[9px] font-black bg-purple-400/20 border border-purple-400/40 text-purple-200 rounded-full">
                            Phrasal Verb
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {/* Favorite Button */}
                      <button
                        onClick={() => onToggleFavorite(verb.id)}
                        className={`p-1.5 rounded-xl transition-all ${
                          isFavorite
                            ? 'text-amber-300 bg-amber-400/20 border border-amber-400/30'
                            : 'text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                        title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                      >
                        <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-300' : ''}`} />
                      </button>

                      {/* Mastered Check */}
                      <button
                        onClick={() => onToggleMastered(verb.id)}
                        className={`p-1.5 rounded-xl transition-all ${
                          isMastered
                            ? 'text-emerald-300 bg-emerald-500/20 border border-emerald-400/40'
                            : 'text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                        title={isMastered ? 'Dominado' : 'Marcar como dominado'}
                      >
                        <CheckCircle2 className={`w-4 h-4 ${isMastered ? 'fill-emerald-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Main English Verb Header + Audio */}
                  <div className="flex items-baseline justify-between mb-1">
                    <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2 drop-shadow-sm">
                      <span>{verb.english}</span>
                    </h3>

                    <button
                      onClick={() => handlePlayAudio(verb.english, verb.id)}
                      className={`p-2 rounded-xl transition-all ${
                        isSpeaking
                          ? 'bg-indigo-500 text-white scale-110 shadow-lg shadow-indigo-500/50'
                          : 'bg-white/10 text-indigo-200 border border-white/20 hover:bg-white/20 hover:text-white'
                      }`}
                      title="Escuchar pronunciación correcta"
                    >
                      <Volume2 className={`w-4 h-4 ${isSpeaking ? 'animate-bounce' : ''}`} />
                    </button>
                  </div>

                  {/* Spanish Meaning */}
                  <div className="text-sm font-bold text-emerald-300 mb-4">
                    {verb.spanish}
                  </div>

                  {/* Example Sentence Box */}
                  <div className="bg-slate-950/40 backdrop-blur rounded-2xl p-3.5 border border-white/10 mb-4 space-y-1">
                    <div className="flex items-center justify-between text-xs text-indigo-100 font-medium">
                      <span>"{verb.exampleEn}"</span>
                      <button
                        onClick={() => handlePlayAudio(verb.exampleEn, `${verb.id}_ex`)}
                        className="text-slate-300 hover:text-indigo-200 transition-colors p-1"
                        title="Escuchar ejemplo completo"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-300 italic">
                      "{verb.exampleEs}"
                    </div>
                  </div>
                </div>

                {/* Bottom Card Action: Live AI Practice shortcut */}
                <button
                  onClick={() => onPracticeWithVerb(verb)}
                  className="w-full mt-2 py-2 px-3 rounded-xl bg-white/10 hover:bg-indigo-500/30 border border-white/15 hover:border-indigo-400/50 text-slate-100 text-xs font-bold flex items-center justify-center gap-2 transition-all group shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-pink-300 group-hover:rotate-12 transition-transform" />
                  <span>Crear tutorial en Taller A2</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
