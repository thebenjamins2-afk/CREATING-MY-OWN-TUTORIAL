import React, { useState } from 'react';
import { GRAMMAR_STEPS } from '../data/grammarData';
import { speakText } from '../utils/audio';
import {
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Volume2,
  Sparkles,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

export const GrammarGuideView: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<number>(1);

  const activeStep = GRAMMAR_STEPS.find((s) => s.id === activeStepId) || GRAMMAR_STEPS[0];

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-2xl">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold shadow-sm backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5 text-indigo-300" />
            <span>Guía Completa de 7 Pasos — Documento "GIVE INSTRUCTIONS"</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-md">
            Estructuras Gramaticales de Tutoriales
          </h2>
          <p className="text-slate-200 text-sm font-medium">
            Domina los imperativos, conectores de secuencia, pronombres de objeto, advertencias, preposiciones y frases de cierre.
          </p>
        </div>
      </div>

      {/* Step Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {GRAMMAR_STEPS.map((step) => {
          const isSel = step.id === activeStepId;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStepId(step.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all flex items-center gap-2 ${
                isSel
                  ? 'bg-white/30 text-white border border-white/40 shadow-lg backdrop-blur-md'
                  : 'glass text-slate-300 border border-white/15 hover:bg-white/20'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white/15 text-indigo-200 flex items-center justify-center text-[10px] font-black border border-white/20">
                {step.id}
              </span>
              <span>Paso {step.id}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Content */}
      <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
        <div className="space-y-2 border-b border-white/15 pb-4">
          <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            {activeStep.subtitle}
          </span>
          <h3 className="text-2xl font-black text-white drop-shadow-sm">{activeStep.title}</h3>
        </div>

        {/* Why Important Callout */}
        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-indigo-100 text-xs sm:text-sm leading-relaxed flex items-start gap-3 backdrop-blur-md">
          <Sparkles className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
          <div>
            <strong>Por qué es importante:</strong> {activeStep.whyImportant}
          </div>
        </div>

        {/* Formula Box */}
        {activeStep.formula && (
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Fórmula Gramatical:
            </label>
            <div className="p-4 rounded-2xl bg-slate-950/40 border border-white/20 text-base sm:text-lg font-mono text-emerald-200 font-bold backdrop-blur">
              {activeStep.formula}
            </div>
          </div>
        )}

        {/* Golden Rule Card */}
        <div className="rounded-2xl bg-amber-500/15 border border-amber-400/30 p-5 space-y-3 backdrop-blur-md">
          <div className="flex items-center gap-2 text-amber-300 font-black text-sm">
            <AlertTriangle className="w-5 h-5" />
            <span>REGLA DE ORO (El error más común)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/30 text-rose-200 flex items-center gap-2 font-bold">
              <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
              <span>✗ Incorrecto: {activeStep.goldenRule.incorrect}</span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>✓ Correcto: {activeStep.goldenRule.correct}</span>
            </div>
          </div>

          <p className="text-xs text-amber-100/90 italic pt-1 font-medium">
            {activeStep.goldenRule.note}
          </p>
        </div>

        {/* Examples Section */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Ejemplos Prácticos en Acción:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeStep.examples.map((ex, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl glass border border-white/15 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-black text-white">{ex.en}</div>
                  <div className="text-xs text-slate-300 font-medium">{ex.es}</div>
                </div>
                <button
                  onClick={() => speakText(ex.en, 'en-US', 0.9)}
                  className="p-2 rounded-xl bg-white/10 text-indigo-200 hover:bg-white/20 transition-all border border-white/15"
                  title="Escuchar audio"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Useful Phrases */}
        {activeStep.usefulPhrases && activeStep.usefulPhrases.length > 0 && (
          <div className="space-y-3 pt-2">
            <h4 className="text-sm font-bold text-purple-200 uppercase tracking-wider">
              Frases Útiles para Sonar más Auténtico:
            </h4>
            <div className="space-y-2">
              {activeStep.usefulPhrases.map((p, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-white/10 border border-white/15 text-xs flex items-center justify-between backdrop-blur-md"
                >
                  <div>
                    <span className="font-extrabold text-purple-100 block">{p.phrase}</span>
                    <span className="text-slate-300 font-medium">{p.translation}</span>
                  </div>
                  <button
                    onClick={() => speakText(p.phrase, 'en-US', 0.9)}
                    className="p-1.5 text-purple-200 hover:text-white"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
