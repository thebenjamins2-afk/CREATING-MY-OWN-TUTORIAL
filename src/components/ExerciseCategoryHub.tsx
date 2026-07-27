import React from 'react';
import { ViewMode, UserProfile, UserProgress } from '../types';
import {
  Sparkles,
  Layers,
  Edit3,
  Volume2,
  Gamepad2,
  HelpCircle,
  FileText,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
} from 'lucide-react';

interface ExerciseCategoryHubProps {
  userProfile: UserProfile | null;
  userProgress: UserProgress;
  onSelectCategory: (mode: ViewMode) => void;
  onChangeUser: () => void;
}

export const ExerciseCategoryHub: React.FC<ExerciseCategoryHubProps> = ({
  userProfile,
  userProgress,
  onSelectCategory,
  onChangeUser,
}) => {
  const CATEGORIES = [
    {
      id: 'tutorial-workshop' as ViewMode,
      title: '🛠️ Taller de Tutoriales A2',
      subtitle: 'PROYECTO PRINCIPAL',
      description: 'Crea paso a paso tu propio tutorial en inglés usando conectores de secuencia (First, Then, Next, Finally) y verbos imperativos.',
      icon: Sparkles,
      color: 'from-purple-600/40 via-indigo-600/40 to-purple-800/40 border-purple-400/50',
      badge: 'PROYECTO A2',
      badgeColor: 'bg-purple-500 text-white',
      xpReward: '+60 XP por tutorial',
    },
    {
      id: 'flashcards' as ViewMode,
      title: '🎴 Tarjetas e Instrucciones (Flashcards)',
      subtitle: 'VOCABULARIO Y RETOS',
      description: 'Estudia verbos organizados por categorías con fonética y voz nativa, y completa retos interactivos de oraciones al instante.',
      icon: Layers,
      color: 'from-blue-600/30 to-indigo-700/30 border-blue-400/40',
      badge: 'INTERACTIVO',
      badgeColor: 'bg-blue-500 text-white',
      xpReward: '+15 XP por verbo',
    },
    {
      id: 'quiz' as ViewMode,
      title: '✏️ Práctica de Escritura (Quiz)',
      subtitle: 'GRAMÁTICA Y ORACIONES',
      description: 'Completa oraciones con el verbo o la forma imperativa correcta para fortalecer tu precisión de redacción.',
      icon: Edit3,
      color: 'from-emerald-600/30 to-teal-700/30 border-emerald-400/40',
      badge: 'EVALUACIÓN',
      badgeColor: 'bg-emerald-500 text-white',
      xpReward: '+15 XP por acierto',
    },
    {
      id: 'listening' as ViewMode,
      title: '🎧 Práctica de Escucha (Listening)',
      subtitle: 'COMPRENSIÓN AUDITIVA',
      description: 'Escucha oraciones habladas por pronunciaciones nativas y detecta el verbo o la instrucción correcta.',
      icon: Volume2,
      color: 'from-cyan-600/30 to-blue-700/30 border-cyan-400/40',
      badge: 'AUDIO NATIVO',
      badgeColor: 'bg-cyan-500 text-white',
      xpReward: '+15 XP por listening',
    },
    {
      id: 'memory-game' as ViewMode,
      title: '🎮 Juego de Memoria de Verbos',
      subtitle: 'GAMIFICACIÓN',
      description: 'Pon a prueba tu agilidad mental emparejando tarjetas de verbos en inglés con sus traducciones e ilustraciones.',
      icon: Gamepad2,
      color: 'from-amber-600/30 to-orange-700/30 border-amber-400/40',
      badge: 'JUEGO',
      badgeColor: 'bg-amber-500 text-white',
      xpReward: '+50 XP por victoria',
    },
    {
      id: 'grammar' as ViewMode,
      title: '📖 Guía Gramatical A2 (7 Pasos)',
      subtitle: 'REGLAS Y FÓRMULAS',
      description: 'Consulta las fórmulas doradas para dar órdenes, sugerencias y conectar instrucciones sin cometer errores.',
      icon: FileText,
      color: 'from-slate-700/40 to-slate-800/40 border-slate-400/30',
      badge: 'GUÍA DE ESTUDIO',
      badgeColor: 'bg-slate-600 text-white',
      xpReward: 'Teoría A2',
    },
    {
      id: 'tutorials' as ViewMode,
      title: '📄 Ejemplos PDF de Tutoriales',
      subtitle: 'MODELOS DE REFERENCIA',
      description: 'Lee tutoriales resueltos sobre cómo preparar recetas, limpiar pantallas y organizar tu espacio de estudio.',
      icon: BookOpen,
      color: 'from-indigo-700/30 to-slate-800/30 border-indigo-400/30',
      badge: 'LECTURA A2',
      badgeColor: 'bg-indigo-600 text-white',
      xpReward: 'Modelos PDF',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-fadeIn">
      {/* User Header / Welcome Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-500/30 border-2 border-purple-400/50 flex items-center justify-center text-3xl shadow-lg shrink-0">
            {userProfile?.avatar || '🎓'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                ¡Hola, {userProfile?.name || 'Estudiante'}! 👋
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-bold">
                Nivel {userProfile?.levelGoal || 'A2'}
              </span>
            </div>
            <p className="text-slate-200 text-xs sm:text-sm font-medium mt-1">
              Selecciona una categoría de ejercicios para empezar a practicar.
            </p>
          </div>
        </div>

        {/* User Stats bar */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/60 border border-white/15">
            <Zap className="w-4 h-4 text-amber-300" />
            <div>
              <div className="text-[10px] font-black uppercase text-slate-300">Total XP</div>
              <div className="text-sm font-black text-amber-300">{userProgress.xp} XP</div>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/60 border border-white/15">
            <Award className="w-4 h-4 text-purple-300" />
            <div>
              <div className="text-[10px] font-black uppercase text-slate-300">Nivel</div>
              <div className="text-sm font-black text-purple-200">{userProgress.level}</div>
            </div>
          </div>

          <button
            onClick={onChangeUser}
            className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all"
            title="Cambiar o crear usuario"
          >
            👤 Cambiar
          </button>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <span>Categorías de Ejercicios Disponibles</span>
          </h3>
          <span className="text-xs text-indigo-200 font-bold">8 Módulos Prácticos</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`glass-card rounded-3xl p-6 border bg-gradient-to-br ${cat.color} hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-xl flex flex-col justify-between space-y-4 group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${cat.badgeColor} shadow-sm`}>
                      {cat.badge}
                    </span>
                    <span className="text-xs font-extrabold text-amber-300 bg-black/30 px-2.5 py-1 rounded-xl border border-white/10">
                      {cat.xpReward}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] uppercase font-black tracking-widest text-indigo-200">
                      {cat.subtitle}
                    </div>
                    <h4 className="text-lg sm:text-xl font-black text-white group-hover:text-purple-200 transition-colors">
                      {cat.title}
                    </h4>
                  </div>

                  <p className="text-xs text-slate-200 font-medium leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-white group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5">
                    <span>Empezar Ejercicio</span>
                    <ArrowRight className="w-4 h-4 text-purple-300" />
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-purple-500 transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
