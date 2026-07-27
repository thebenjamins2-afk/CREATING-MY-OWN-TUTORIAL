import React, { useState } from 'react';
import { UserProfile } from '../types';
import { KetsiLogo } from './KetsiLogo';
import { UserPlus, UserCheck, Sparkles, LogIn, Award, BookOpen, Check } from 'lucide-react';

interface UserLoginModalProps {
  onSelectUser: (profile: UserProfile) => void;
  existingProfiles: UserProfile[];
  currentProfile: UserProfile | null;
  onClose?: () => void;
}

const AVATARS = ['🎓', '🚀', '🦊', '🌟', '🎧', '⚡', '🎨', '🏆', '💡', '🔥'];

export const UserLoginModal: React.FC<UserLoginModalProps> = ({
  onSelectUser,
  existingProfiles,
  currentProfile,
  onClose,
}) => {
  const [mode, setMode] = useState<'create' | 'select'>(existingProfiles.length > 0 ? 'select' : 'create');
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🎓');
  const [levelGoal, setLevelGoal] = useState<'A2' | 'A1' | 'B1'>('A2');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProfile: UserProfile = {
      id: 'usr_' + Date.now(),
      name: name.trim(),
      avatar,
      levelGoal,
      createdAt: new Date().toISOString(),
    };

    onSelectUser(newProfile);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card w-full max-w-lg rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 text-white relative">
        {onClose && currentProfile && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white font-bold text-sm bg-white/10 px-3 py-1 rounded-full border border-white/15"
          >
            ✕ Cerrar
          </button>
        )}

        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <KetsiLogo size="lg" showSubtext={true} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white pt-1">
            {mode === 'create' ? 'Crear Perfil de Estudiante' : 'Acceder / Seleccionar Usuario'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 font-medium">
            Ingresa tu nombre para guardar tus ejercicios, puntos XP y tutoriales creados.
          </p>
        </div>

        {/* Mode Switch tabs if existing profiles exist */}
        {existingProfiles.length > 0 && (
          <div className="flex rounded-2xl bg-slate-900/60 p-1 border border-white/10 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setMode('select')}
              className={`flex-1 py-2 rounded-xl transition-all ${
                mode === 'select' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Usuarios Guardados ({existingProfiles.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('create')}
              className={`flex-1 py-2 rounded-xl transition-all ${
                mode === 'create' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              + Nuevo Usuario
            </button>
          </div>
        )}

        {mode === 'select' ? (
          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {existingProfiles.map((p) => {
              const isCurrent = currentProfile?.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectUser(p)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-purple-500/30 border-purple-400/60 text-white shadow-lg'
                      : 'glass border-white/15 hover:bg-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{p.avatar}</span>
                    <div>
                      <div className="font-extrabold text-sm">{p.name}</div>
                      <div className="text-xs text-indigo-200">Nivel de Práctica: {p.levelGoal}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCurrent && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-[10px] font-black uppercase">
                        Activo
                      </span>
                    )}
                    <LogIn className="w-4 h-4 text-purple-300" />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase text-indigo-200 tracking-wider">
                Tu Nombre / Apodo:
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Mateo, Sofía, Lucas..."
                className="glass-input w-full p-3.5 rounded-2xl text-white font-bold text-sm focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase text-indigo-200 tracking-wider">
                Elige tu Avatar:
              </label>
              <div className="flex flex-wrap gap-2 justify-center p-2 rounded-2xl bg-slate-900/40 border border-white/10">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setAvatar(av)}
                    className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                      avatar === av ? 'bg-purple-500 scale-110 shadow-lg border-2 border-white' : 'hover:bg-white/10'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold uppercase text-indigo-200 tracking-wider">
                Objetivo de Aprendizaje:
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                {[
                  { id: 'A2', title: 'A2 - Tutoriales & Instrucciones' },
                  { id: 'A1', title: 'A1 - Básico Verbos' },
                  { id: 'B1', title: 'B1 - Fluidez' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setLevelGoal(g.id as any)}
                    className={`p-2.5 rounded-xl border transition-all text-center ${
                      levelGoal === g.id
                        ? 'bg-purple-500 border-white/40 text-white shadow-md'
                        : 'glass border-white/15 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg border border-white/20 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Crear Perfil y Empezar Ejercicios 🚀</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
