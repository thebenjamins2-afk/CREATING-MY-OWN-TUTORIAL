import React, { useState } from 'react';
import { SAMPLE_TUTORIALS } from '../data/sampleTutorials';
import { speakText } from '../utils/audio';
import {
  FileText,
  Volume2,
  Coffee,
  Smartphone,
  Sparkles,
  Droplets,
  Utensils,
  ChevronRight,
  Play,
} from 'lucide-react';

export const SampleTutorialsView: React.FC = () => {
  const [selectedTutorialId, setSelectedTutorialId] = useState<string>(SAMPLE_TUTORIALS[0].id);

  const activeTutorial = SAMPLE_TUTORIALS.find((t) => t.id === selectedTutorialId) || SAMPLE_TUTORIALS[0];

  const getTutorialIcon = (cat: string) => {
    if (cat.includes('Cocina')) return Coffee;
    if (cat.includes('Tecnología')) return Smartphone;
    if (cat.includes('Limpieza')) return Droplets;
    return FileText;
  };

  const ActiveIcon = getTutorialIcon(activeTutorial.category);

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-2xl">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-teal-200 text-xs font-bold shadow-sm backdrop-blur-md">
            <FileText className="w-3.5 h-3.5 text-teal-300" />
            <span>Tutoriales Integrados del PDF</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-md">
            Tutoriales de Referencia Completos
          </h2>
          <p className="text-slate-200 text-sm font-medium">
            Lee y escucha cómo se combinan todos los 7 elementos gramaticales (imperativo, conectores, advertencias, cantidades y frases de cierre) en ejemplos reales.
          </p>
        </div>
      </div>

      {/* Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SAMPLE_TUTORIALS.map((tut) => {
          const Icon = getTutorialIcon(tut.category);
          const isSel = tut.id === selectedTutorialId;
          return (
            <button
              key={tut.id}
              onClick={() => setSelectedTutorialId(tut.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                isSel
                  ? 'bg-white/30 border-white/40 text-white shadow-xl backdrop-blur-md'
                  : 'glass text-slate-200 border-white/15 hover:bg-white/20'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isSel ? 'bg-white/25 text-white border border-white/30' : 'bg-white/10 text-indigo-200 border border-white/15'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-80 text-indigo-200">
                  {tut.category}
                </div>
                <div className="font-black text-sm leading-tight drop-shadow-xs">{tut.title}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tutorial Viewer Card */}
      <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 text-indigo-300 flex items-center justify-center shadow-inner">
              <ActiveIcon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                {activeTutorial.category}
              </span>
              <h3 className="text-2xl font-black text-white drop-shadow-sm">{activeTutorial.title}</h3>
              <p className="text-xs text-slate-300 font-medium">{activeTutorial.titleEs}</p>
            </div>
          </div>

          <button
            onClick={() => {
              const fullText = `${activeTutorial.intro.en} ${activeTutorial.steps.map((s) => s.audioText).join(' ')} ${activeTutorial.closing.en}`;
              speakText(fullText, 'en-US', 0.9);
            }}
            className="px-4 py-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold flex items-center gap-2 transition-all shadow-md border border-white/20"
          >
            <Play className="w-4 h-4" />
            <span>Escuchar Tutorial Completo</span>
          </button>
        </div>

        {/* Intro Box */}
        <div className="p-4 rounded-2xl bg-slate-950/40 border border-white/15 space-y-1 backdrop-blur">
          <p className="text-sm font-extrabold text-indigo-100">"{activeTutorial.intro.en}"</p>
          <p className="text-xs text-slate-300 italic font-medium">"{activeTutorial.intro.es}"</p>
        </div>

        {/* Step List */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Pasos de la Guía:
          </h4>
          <div className="space-y-3">
            {activeTutorial.steps.map((step) => (
              <div
                key={step.number}
                className="p-4 rounded-2xl glass border border-white/15 flex items-start gap-4 transition-all hover:border-white/30 backdrop-blur-md"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500 text-white font-black text-sm flex items-center justify-center shrink-0 border border-white/20 shadow-sm">
                  {step.number}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-black text-white">{step.en}</p>
                  <p className="text-xs text-slate-300 italic font-medium">{step.es}</p>
                </div>
                <button
                  onClick={() => speakText(step.audioText, 'en-US', 0.9)}
                  className="p-2 rounded-xl bg-white/10 text-indigo-200 hover:bg-white/20 hover:text-white transition-all border border-white/15 shrink-0"
                  title="Escuchar paso"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Box */}
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-xs sm:text-sm flex items-center justify-between backdrop-blur-md">
          <div>
            <strong>Cierre del Tutorial:</strong> "{activeTutorial.closing.en}"
            <span className="block text-slate-200 italic text-xs mt-0.5 font-medium">
              "{activeTutorial.closing.es}"
            </span>
          </div>
          <button
            onClick={() => speakText(activeTutorial.closing.en, 'en-US', 0.9)}
            className="p-2 text-emerald-200 hover:text-white"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
