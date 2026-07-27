import React, { useState } from 'react';
import { Verb, UserProgress } from '../types';
import { speakText, soundFx } from '../utils/audio';
import {
  Sparkles,
  CheckCircle2,
  Volume2,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Award,
  Zap,
  HelpCircle,
  Play,
  FileText,
  AlertTriangle,
  Lightbulb,
  Layers,
  Send,
} from 'lucide-react';

interface A2TutorialWorkshopProps {
  verbs: Verb[];
  userProgress: UserProgress;
  onRewardXp: (amount: number, reason: string) => void;
  onSaveCustomTutorial: (title: string, content: string, feedback?: string, score?: number) => void;
  soundEnabled: boolean;
}

// Preset A2 Practice Topics with guided exercises
const A2_PRACTICE_TOPICS = [
  {
    id: 'smoothie',
    titleEn: 'How to Make a Fruit Smoothie',
    titleEs: 'Cómo Hacer un Smoothie de Fruta',
    category: 'Cocina A2',
    icon: '🥤',
    requiredVerbs: ['wash', 'cut', 'add', 'blend', 'pour', 'serve'],
    connectors: ['First,', 'Second,', 'Then,', 'Next,', 'After that,', 'Finally,'],
    scrambledSteps: [
      { id: 's1', connector: 'First,', correctVerb: 'wash', targetEn: 'wash the fresh fruits with water.', es: 'lava las frutas frescas con agua.' },
      { id: 's2', connector: 'Second,', correctVerb: 'cut', targetEn: 'cut the banana and apples into small pieces.', es: 'corta el plátano y las manzanas en trozos pequeños.' },
      { id: 's3', connector: 'Then,', correctVerb: 'add', targetEn: 'add the fruit, milk, and ice into the blender.', es: 'agrega la fruta, leche e hielo en la licuadora.' },
      { id: 's4', connector: 'Next,', correctVerb: 'blend', targetEn: 'blend all the ingredients for 1 minute.', es: 'licúa todos los ingredientes por 1 minuto.' },
      { id: 's5', connector: 'After that,', correctVerb: 'pour', targetEn: 'pour the delicious smoothie into a glass.', es: 'vierte el delicioso smoothie en un vaso.' },
      { id: 's6', connector: 'Finally,', correctVerb: 'serve', targetEn: 'serve immediately and enjoy your drink!', es: '¡sirve inmediatamente y disfruta tu bebida!' },
    ],
    warningOptions: [
      'Be careful when you use the blender lid!',
      'Make sure not to spill the milk.',
      'Remember to wash your hands first.',
    ],
  },
  {
    id: 'phone_clean',
    titleEn: 'How to Clean Your Smartphone Screen',
    titleEs: 'Cómo Limpiar la Pantalla de tu Celular',
    category: 'Tecnología / Limpieza A2',
    icon: '📱',
    requiredVerbs: ['turn off', 'unplug', 'wipe', 'apply', 'dry'],
    connectors: ['First,', 'Then,', 'Next,', 'After that,', 'Finally,'],
    scrambledSteps: [
      { id: 's1', connector: 'First,', correctVerb: 'turn off', targetEn: 'turn off your mobile phone completely.', es: 'apaga tu teléfono móvil por completo.' },
      { id: 's2', connector: 'Then,', correctVerb: 'unplug', targetEn: 'unplug any charger cables connected to it.', es: 'desconecta cualquier cable cargador.' },
      { id: 's3', connector: 'Next,', correctVerb: 'apply', targetEn: 'apply a small spray of screen cleaner on a cloth.', es: 'aplica un poco de limpiador en un paño.' },
      { id: 's4', connector: 'After that,', correctVerb: 'wipe', targetEn: 'wipe the screen gently in small circles.', es: 'limpia la pantalla suavemente en círculos.' },
      { id: 's5', connector: 'Finally,', correctVerb: 'dry', targetEn: 'dry the phone with a soft microfiber towel.', es: 'seca el teléfono con una toalla suave de microfibra.' },
    ],
    warningOptions: [
      'Be careful not to spray water directly into the speaker!',
      'Make sure the phone is unplugged before cleaning.',
      'Do not press too hard on the display screen.',
    ],
  },
  {
    id: 'desk_organize',
    titleEn: 'How to Organize Your Study Desk',
    titleEs: 'Cómo Organizar tu Escritorio de Estudio',
    category: 'Oficina / Orden A2',
    icon: '📚',
    requiredVerbs: ['empty', 'clean', 'group', 'place', 'put away'],
    connectors: ['First,', 'Then,', 'Next,', 'After that,', 'Finally,'],
    scrambledSteps: [
      { id: 's1', connector: 'First,', correctVerb: 'empty', targetEn: 'empty your entire desk surface.', es: 'vacía toda la superficie de tu escritorio.' },
      { id: 's2', connector: 'Then,', correctVerb: 'clean', targetEn: 'clean the dust with a damp cloth.', es: 'limpia el polvo con un paño húmedo.' },
      { id: 's3', connector: 'Next,', correctVerb: 'group', targetEn: 'group your pencils, notebooks, and cables.', es: 'agrupa tus lápices, cuadernos y cables.' },
      { id: 's4', connector: 'After that,', correctVerb: 'place', targetEn: 'place your laptop and lamp in the center.', es: 'coloca tu laptop y lámpara en el centro.' },
      { id: 's5', connector: 'Finally,', correctVerb: 'put away', targetEn: 'put away trash and enjoy your tidy study space!', es: '¡bota la basura y disfruta tu espacio ordenado!' },
    ],
    warningOptions: [
      'Make sure to keep liquid drinks away from your keyboard.',
      'Be careful with sharp scissors on the wooden desk.',
      'Don’t leave tangled cables on the floor.',
    ],
  },
];

export const A2TutorialWorkshop: React.FC<A2TutorialWorkshopProps> = ({
  verbs,
  userProgress,
  onRewardXp,
  onSaveCustomTutorial,
  soundEnabled,
}) => {
  const [activeTab, setActiveTab] = useState<'guided-practice' | 'freeform-builder'>('guided-practice');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('smoothie');
  const [stage, setStage] = useState<1 | 2 | 3>(1); // Stage 1: Verb fill-in, Stage 2: Connectors & Warnings, Stage 3: Complete Review

  // Exercise State for Guided Topic
  const activeTopic = A2_PRACTICE_TOPICS.find((t) => t.id === selectedTopicId) || A2_PRACTICE_TOPICS[0];
  const [userVerbs, setUserVerbs] = useState<Record<string, string>>({});
  const [selectedWarning, setSelectedWarning] = useState<string>(activeTopic.warningOptions[0]);
  const [customClosing, setCustomClosing] = useState<string>('Now you have a great result! Enjoy your project.');
  const [completedTopic, setCompletedTopic] = useState(false);

  // Freeform Builder State
  const [freeTitle, setFreeTitle] = useState('');
  const [freeCategory, setFreeCategory] = useState('Cocina');
  const [freeSteps, setFreeSteps] = useState([
    { connector: 'First,', verb: 'open', details: 'the box carefully.' },
    { connector: 'Then,', verb: 'add', details: 'the water and stir well.' },
    { connector: 'Next,', verb: 'heat', details: 'it for 2 minutes.' },
    { connector: 'Finally,', verb: 'serve', details: 'it warm and enjoy!' },
  ]);
  const [freeWarning, setFreeWarning] = useState('Be careful not to burn yourself.');
  const [analyzingFree, setAnalyzingFree] = useState(false);
  const [freeFeedback, setFreeFeedback] = useState<any>(null);

  const handleVerbSelect = (stepId: string, val: string) => {
    setUserVerbs((prev) => ({ ...prev, [stepId]: val }));
  };

  const checkGuidedAnswers = () => {
    let allCorrect = true;
    activeTopic.scrambledSteps.forEach((step) => {
      if (userVerbs[step.id] !== step.correctVerb) {
        allCorrect = false;
      }
    });

    if (allCorrect) {
      if (soundEnabled) soundFx.play('correct');
      onRewardXp(40, `Práctica Guiada A2: ${activeTopic.titleEn}`);
      setStage(2);
    } else {
      if (soundEnabled) soundFx.play('wrong');
      alert('Algunos verbos no son correctos para las acciones indicadas. ¡Revisa el significado de cada paso e intentalo de nuevo!');
    }
  };

  const handleCompleteGuided = () => {
    if (soundEnabled) soundFx.play('win');
    onRewardXp(60, `Tutorial A2 Completado: ${activeTopic.titleEn}`);

    // Build complete tutorial text
    const fullContent = `${activeTopic.titleEn}\n\n` +
      activeTopic.scrambledSteps.map((s) => `${s.connector} ${userVerbs[s.id]} ${s.targetEn.split(' ').slice(1).join(' ')}`).join('\n') +
      `\n\nWarning: ${selectedWarning}\n\nClosing: ${customClosing}`;

    onSaveCustomTutorial(activeTopic.titleEn, fullContent, '¡Tutorial completado con éxito con la estructura A2!', 95);
    setCompletedTopic(true);
    setStage(3);
  };

  const handlePlayStepAudio = (text: string) => {
    speakText(text, 'en-US', 0.9);
  };

  const handleAnalyzeFreeform = async () => {
    if (!freeTitle.trim()) {
      alert('Por favor escribe un título para tu tutorial A2.');
      return;
    }
    setAnalyzingFree(true);

    const fullTutorialText = `${freeTitle}\n\n` +
      freeSteps.map((s) => `${s.connector} ${s.verb} ${s.details}`).join('\n') +
      `\n\nWarning: ${freeWarning}`;

    try {
      const res = await fetch('/api/correct', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentence: fullTutorialText,
          contextType: 'tutorial',
        }),
      });

      const data = await res.json();
      setFreeFeedback(data);

      if (data.score) {
        onRewardXp(data.score, `Creador A2: ${freeTitle}`);
        onSaveCustomTutorial(freeTitle, fullTutorialText, data.explanationEs, data.score);
        if (soundEnabled) soundFx.play(data.score >= 80 ? 'win' : 'correct');
      }
    } catch (e) {
      console.error(e);
      alert('Ocurrió un error analizando el tutorial.');
    } finally {
      setAnalyzingFree(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl backdrop-blur-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-purple-200 text-xs font-bold shadow-sm backdrop-blur-md">
          <BookOpen className="w-3.5 h-3.5 text-purple-300" />
          <span>Ruta de Aprendizaje A2: "Give Instructions & Tutorials"</span>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-md">
            Taller Práctico: Crea Tu Propio Tutorial en Inglés
          </h2>
          <p className="text-slate-200 text-xs sm:text-sm font-medium leading-relaxed">
            Aprende a dar instrucciones paso a paso nivel A2 utilizando la fórmula esencial: <strong className="text-purple-200 font-bold">Conector de Secuencia</strong> + <strong className="text-emerald-200 font-bold">Verbo en Imperativo</strong> + <strong className="text-amber-200 font-bold">Advertencias de Seguridad</strong>.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => setActiveTab('guided-practice')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-md ${
              activeTab === 'guided-practice'
                ? 'bg-purple-500 text-white border border-white/30'
                : 'bg-white/10 text-slate-300 border border-white/15 hover:bg-white/20'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>1. Ejercicios Guiados A2 (Paso a Paso)</span>
          </button>

          <button
            onClick={() => setActiveTab('freeform-builder')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-md ${
              activeTab === 'freeform-builder'
                ? 'bg-indigo-500 text-white border border-white/30'
                : 'bg-white/10 text-slate-300 border border-white/15 hover:bg-white/20'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>2. Creador de Tutoriales Originales + IA Evaluadora</span>
          </button>
        </div>
      </div>

      {activeTab === 'guided-practice' ? (
        <div className="space-y-6">
          {/* Topic Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {A2_PRACTICE_TOPICS.map((topic) => {
              const isSel = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setUserVerbs({});
                    setStage(1);
                    setCompletedTopic(false);
                  }}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    isSel
                      ? 'bg-purple-500/30 border-purple-400/60 text-white shadow-xl backdrop-blur-md'
                      : 'glass border-white/15 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  <div className="text-2xl mb-1">{topic.icon}</div>
                  <div className="text-[10px] uppercase font-black tracking-wider text-purple-300">
                    {topic.category}
                  </div>
                  <div className="font-extrabold text-sm leading-snug">{topic.titleEn}</div>
                  <div className="text-xs text-slate-300 italic">{topic.titleEs}</div>
                </button>
              );
            })}
          </div>

          {/* Guided Stage View */}
          <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
            {/* Stage indicator */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs">
              <div className="flex items-center gap-2 font-black text-purple-200">
                <span>Paso {stage} de 3:</span>
                <span className="text-white">
                  {stage === 1 && 'Selecciona los Verbos en Imperativo'}
                  {stage === 2 && 'Agrega Advertencias y Cierre A2'}
                  {stage === 3 && '¡Tutorial A2 Finalizado!'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-300 text-[11px] font-bold">
                <Lightbulb className="w-4 h-4 text-amber-300" />
                <span>Nivel A2 - Estructura Imperativa</span>
              </div>
            </div>

            {stage === 1 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white">
                    {activeTopic.icon} {activeTopic.titleEn}
                  </h3>
                  <p className="text-xs text-slate-200 font-medium">
                    Completa las instrucciones seleccionando el verbo correcto en imperativo que realiza la acción propuesta:
                  </p>
                </div>

                {/* Scrambled Steps with verb drop-downs */}
                <div className="space-y-3">
                  {activeTopic.scrambledSteps.map((step, idx) => (
                    <div
                      key={step.id}
                      className="p-4 rounded-2xl glass border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-purple-500 text-white font-black text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="text-sm font-extrabold text-indigo-200 font-mono">
                          {step.connector}
                        </div>
                      </div>

                      <div className="flex-1 flex flex-wrap items-center gap-2 text-sm text-white font-medium">
                        <select
                          value={userVerbs[step.id] || ''}
                          onChange={(e) => handleVerbSelect(step.id, e.target.value)}
                          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-purple-400/50 text-emerald-300 font-black text-sm focus:outline-none"
                        >
                          <option value="">-- Elige Verbo --</option>
                          {activeTopic.requiredVerbs.map((v) => (
                            <option key={v} value={v}>
                              {v}
                            </option>
                          ))}
                        </select>

                        <span>{step.targetEn.split(' ').slice(1).join(' ')}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handlePlayStepAudio(
                            `${step.connector} ${userVerbs[step.id] || step.correctVerb} ${step.targetEn.split(' ').slice(1).join(' ')}`
                          )
                        }
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-200 transition-all border border-white/15 shrink-0 self-end sm:self-center"
                        title="Escuchar este paso"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={checkGuidedAnswers}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg border border-white/20"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Verificar Verbos e Ir al Paso 2 (+40 XP)</span>
                </button>
              </div>
            )}

            {stage === 2 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-white">
                    Paso 2: Advertencias y Frase de Cierre (Level A2)
                  </h3>
                  <p className="text-xs text-slate-200 font-medium">
                    En los tutoriales en inglés es muy importante ofrecer un consejo de seguridad ("Be careful...") y finalizar con ánimo ("Enjoy...").
                  </p>
                </div>

                {/* Warning selection */}
                <div className="space-y-3">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Selecciona la advertencia de seguridad para tu tutorial:</span>
                  </label>

                  <div className="space-y-2">
                    {activeTopic.warningOptions.map((warn, i) => (
                      <label
                        key={i}
                        className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                          selectedWarning === warn
                            ? 'bg-amber-500/20 border-amber-400/60 text-white font-bold'
                            : 'glass border-white/15 text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        <input
                          type="radio"
                          name="warningOpt"
                          checked={selectedWarning === warn}
                          onChange={() => setSelectedWarning(warn)}
                          className="accent-amber-400"
                        />
                        <span className="text-xs sm:text-sm">"{warn}"</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Closing Sentence */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    Escribe tu frase de cierre o despedida:
                  </label>
                  <input
                    type="text"
                    value={customClosing}
                    onChange={(e) => setCustomClosing(e.target.value)}
                    className="glass-input w-full p-3.5 rounded-2xl text-white font-medium text-sm focus:outline-none"
                    placeholder="Ej: Enjoy your delicious smoothie!"
                  />
                </div>

                <button
                  onClick={handleCompleteGuided}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg border border-white/20"
                >
                  <Award className="w-5 h-5 text-amber-300" />
                  <span>Finalizar y Guardar Tutorial A2 (+60 XP)</span>
                </button>
              </div>
            )}

            {stage === 3 && (
              <div className="space-y-6 text-center animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto shadow-inner">
                  <Award className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white">¡Gran Trabajo! Tutorial A2 Creado 🎉</h3>
                  <p className="text-slate-200 text-xs sm:text-sm font-medium">
                    Has ensamblado con éxito las instrucciones de "{activeTopic.titleEn}". Escucha el audio completo con pronunciación nativa:
                  </p>
                </div>

                {/* Complete Readout Card */}
                <div className="p-6 rounded-3xl bg-slate-950/60 border border-white/20 space-y-4 text-left backdrop-blur">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-extrabold uppercase text-purple-300 tracking-wider">
                      {activeTopic.category} • Tutorial Completo
                    </span>
                    <button
                      onClick={() => {
                        const text = `${activeTopic.titleEn}. ` +
                          activeTopic.scrambledSteps.map((s) => `${s.connector} ${userVerbs[s.id]} ${s.targetEn.split(' ').slice(1).join(' ')}`).join('. ') +
                          `. Warning: ${selectedWarning}. ${customClosing}`;
                        speakText(text, 'en-US', 0.9);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Escuchar Audio Completo 🔊</span>
                    </button>
                  </div>

                  <div className="space-y-2 text-sm text-white font-medium">
                    <p className="font-black text-lg text-amber-200">{activeTopic.titleEn}</p>
                    {activeTopic.scrambledSteps.map((s, i) => (
                      <p key={i}>
                        <strong className="text-purple-300">{s.connector}</strong> {userVerbs[s.id]} {s.targetEn.split(' ').slice(1).join(' ')}
                      </p>
                    ))}
                    <p className="text-amber-300 italic pt-2">
                      ⚠️ <strong>Warning:</strong> {selectedWarning}
                    </p>
                    <p className="text-emerald-300 font-bold">
                      🌟 {customClosing}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setStage(1)}
                    className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold inline-flex items-center gap-2 border border-white/20"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Practicar Otro Tema</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('freeform-builder')}
                    className="px-5 py-2.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-extrabold inline-flex items-center gap-2 border border-white/20 shadow-md"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Crear Mi Tutorial 100% Original</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Freeform Original Builder */
        <div className="glass-card rounded-3xl border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-300" />
              <span>Creador de Tutorial Original A2 + Evaluación IA</span>
            </h3>
            <p className="text-xs text-slate-200 font-medium">
              Escribe tus propios pasos. La inteligencia artificial analizará el uso de imperativos, conectores de secuencia y ofrecerá corrección en vivo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-extrabold uppercase text-indigo-200">
                Título de tu tutorial en Inglés:
              </label>
              <input
                type="text"
                value={freeTitle}
                onChange={(e) => setFreeTitle(e.target.value)}
                placeholder="Ej: How to Make a Sandwich / How to Clean Headphones"
                className="glass-input w-full p-3.5 rounded-2xl text-white font-bold text-sm focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-extrabold uppercase text-indigo-200">
                Categoría:
              </label>
              <select
                value={freeCategory}
                onChange={(e) => setFreeCategory(e.target.value)}
                className="glass-input w-full p-3.5 rounded-2xl text-white font-extrabold text-sm focus:outline-none bg-slate-900"
              >
                <option value="Cocina">Cocina</option>
                <option value="Tecnología">Tecnología</option>
                <option value="Limpieza">Limpieza</option>
                <option value="Manualidades">Manualidades</option>
                <option value="Oficina">Oficina</option>
              </select>
            </div>
          </div>

          {/* Step Inputs */}
          <div className="space-y-3">
            <label className="text-xs font-extrabold uppercase text-indigo-200 flex items-center justify-between">
              <span>Pasos del Tutorial (Conector + Verbo Imperativo + Detalle):</span>
              <button
                type="button"
                onClick={() =>
                  setFreeSteps((prev) => [
                    ...prev,
                    { connector: 'Then,', verb: 'check', details: 'the final result.' },
                  ])
                }
                className="text-[11px] font-bold text-purple-300 hover:text-white underline"
              >
                + Añadir otro paso
              </button>
            </label>

            <div className="space-y-2">
              {freeSteps.map((step, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-2 p-3 rounded-2xl glass border border-white/15">
                  <span className="w-6 h-6 rounded-full bg-indigo-500/40 text-indigo-200 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>

                  <select
                    value={step.connector}
                    onChange={(e) => {
                      const updated = [...freeSteps];
                      updated[idx].connector = e.target.value;
                      setFreeSteps(updated);
                    }}
                    className="p-2 rounded-xl bg-slate-900 border border-white/20 text-purple-300 font-bold text-xs"
                  >
                    <option value="First,">First,</option>
                    <option value="Second,">Second,</option>
                    <option value="Then,">Then,</option>
                    <option value="Next,">Next,</option>
                    <option value="After that,">After that,</option>
                    <option value="Finally,">Finally,</option>
                  </select>

                  <select
                    value={step.verb}
                    onChange={(e) => {
                      const updated = [...freeSteps];
                      updated[idx].verb = e.target.value;
                      setFreeSteps(updated);
                    }}
                    className="p-2 rounded-xl bg-slate-900 border border-white/20 text-emerald-300 font-bold text-xs"
                  >
                    {verbs.map((v) => (
                      <option key={v.id} value={v.english}>
                        {v.english} ({v.spanish})
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={step.details}
                    onChange={(e) => {
                      const updated = [...freeSteps];
                      updated[idx].details = e.target.value;
                      setFreeSteps(updated);
                    }}
                    className="flex-1 p-2 rounded-xl bg-slate-950/40 border border-white/15 text-white text-xs focus:outline-none min-w-[180px]"
                    placeholder="ej: the water and mix gently."
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Warning */}
          <div className="space-y-1">
            <label className="text-xs font-extrabold uppercase text-amber-300">
              Advertencia de Seguridad (Caution/Warning):
            </label>
            <input
              type="text"
              value={freeWarning}
              onChange={(e) => setFreeWarning(e.target.value)}
              className="glass-input w-full p-3 rounded-2xl text-white text-xs font-medium focus:outline-none"
              placeholder="Ej: Be careful not to burn your hands."
            />
          </div>

          <button
            onClick={handleAnalyzeFreeform}
            disabled={analyzingFree || !freeTitle.trim()}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-600 hover:opacity-90 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg border border-white/20 disabled:opacity-50"
          >
            {analyzingFree ? (
              <span className="animate-pulse">Analizando Tutorial con IA VerbMaster...</span>
            ) : (
              <>
                <Send className="w-5 h-5 text-amber-300" />
                <span>Analizar mi Tutorial con IA (+Puntos XP)</span>
              </>
            )}
          </button>

          {/* AI Feedback Display */}
          {freeFeedback && (
            <div className="p-6 rounded-3xl bg-slate-950/70 border border-purple-400/40 space-y-4 text-left animate-fadeIn backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-xs font-black uppercase text-purple-300 tracking-wider">
                  Resultado de Evaluación IA A2
                </span>
                <div className="text-lg font-black text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-xl border border-emerald-400/30">
                  {freeFeedback.score} / 100 Puntos
                </div>
              </div>

              <p className="text-sm text-white font-medium leading-relaxed">
                {freeFeedback.explanationEs}
              </p>

              {freeFeedback.grammarTips && freeFeedback.grammarTips.length > 0 && (
                <div className="space-y-1">
                  <span className="text-xs font-bold text-amber-300">Consejos Gramaticales A2:</span>
                  <ul className="list-disc list-inside text-xs text-slate-200 space-y-0.5">
                    {freeFeedback.grammarTips.map((tip: string, idx: number) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {freeFeedback.encouragingMessage && (
                <div className="p-3 rounded-2xl bg-purple-500/20 border border-purple-400/30 text-purple-100 text-xs font-bold">
                  {freeFeedback.encouragingMessage}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
