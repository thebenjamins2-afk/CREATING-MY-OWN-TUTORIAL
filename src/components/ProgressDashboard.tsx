import React, { useState } from 'react';
import { UserProgress, Badge, Verb } from '../types';
import { INITIAL_BADGES } from '../data/badgesData';
import { requestNotificationPermission, sendLocalNotification } from '../utils/notifications';
import {
  TrendingUp,
  Award,
  Flame,
  CheckCircle2,
  Bell,
  Sparkles,
  BookOpen,
  Calendar,
  Zap,
  Crown,
  Volume2,
  Smile,
  Clock,
} from 'lucide-react';

interface ProgressDashboardProps {
  userProgress: UserProgress;
  verbs: Verb[];
  onToggleNotificationSetting: (enabled: boolean, time: string) => void;
  soundEnabled: boolean;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  userProgress,
  verbs,
  onToggleNotificationSetting,
  soundEnabled,
}) => {
  const [notifTime, setNotifTime] = useState(userProgress.dailyNotificationTime || '09:00');
  const [testSent, setTestSent] = useState(false);

  const xpForNextLevel = userProgress.level * 100;
  const xpCurrentLevelProgress = userProgress.xp % 100;
  const progressPercent = Math.min(100, Math.round((xpCurrentLevelProgress / 100) * 100));

  const masteredCount = userProgress.masteredVerbIds.length;
  const masteredPercent = Math.round((masteredCount / verbs.length) * 100);

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      onToggleNotificationSetting(true, notifTime);
      sendLocalNotification(
        'VerbMaster - Notificaciones Activadas 🔔',
        `¡Excelente! Recibirás tu motivación diaria a las ${notifTime}.`
      );
    } else {
      alert('Las notificaciones fueron denegadas por el navegador.');
    }
  };

  const handleTestNotification = () => {
    sendLocalNotification(
      'VerbMaster - Recordatorio de Ejemplo 🔥',
      '¡Es hora de practicar! Mantén tu racha de días activa.'
    );
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold shadow-sm backdrop-blur-md">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-300" />
              <span>Panel de Progreso y Estadísticas</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-md">
              Tu Avance en VerbMaster
            </h2>
            <p className="text-slate-200 text-sm font-medium">
              Sigue de cerca tus verbos dominados, racha diaria, insignias obtenidas y tus tutoriales guardados.
            </p>
          </div>

          <div className="glass border border-white/20 rounded-2xl p-4 flex items-center gap-4 text-center shrink-0 shadow-xl backdrop-blur-md">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500 text-white text-2xl font-black shadow-lg flex items-center justify-center border border-white/20">
              Lvl {userProgress.level}
            </div>
            <div className="text-left">
              <div className="text-xs text-slate-300 font-bold uppercase">Experiencia Total</div>
              <div className="text-2xl font-black text-indigo-200">{userProgress.xp} XP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Racha */}
        <div className="glass-card border border-white/20 rounded-3xl p-5 space-y-1 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold uppercase">
            <span>Racha Diaria</span>
            <Flame className="w-4 h-4 text-amber-300 animate-pulse" />
          </div>
          <div className="text-3xl font-black text-amber-300 drop-shadow-xs">
            {userProgress.streak} Días 🔥
          </div>
          <p className="text-[11px] text-slate-300 font-medium pt-1">
            ¡Practica todos los días para multiplicar tu XP!
          </p>
        </div>

        {/* Card 2: Verbos Dominados */}
        <div className="glass-card border border-white/20 rounded-3xl p-5 space-y-1 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold uppercase">
            <span>Verbos Dominados</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          </div>
          <div className="text-3xl font-black text-emerald-300 drop-shadow-xs">
            {masteredCount} / {verbs.length}
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-2 border border-white/10">
            <div
              className="bg-emerald-400 h-full transition-all shadow-sm"
              style={{ width: `${masteredPercent}%` }}
            />
          </div>
        </div>

        {/* Card 3: Juegos Ganados */}
        <div className="glass-card border border-white/20 rounded-3xl p-5 space-y-1 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold uppercase">
            <span>Victorias Memoria</span>
            <Crown className="w-4 h-4 text-indigo-300" />
          </div>
          <div className="text-3xl font-black text-indigo-200 drop-shadow-xs">
            {userProgress.practiceStats.memoryGamesWon}
          </div>
          <p className="text-[11px] text-slate-300 font-medium pt-1">
            Partidas de parejas completadas.
          </p>
        </div>

        {/* Card 4: Tutoriales Creados */}
        <div className="glass-card border border-white/20 rounded-3xl p-5 space-y-1 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center justify-between text-slate-300 text-xs font-bold uppercase">
            <span>Tutoriales Creados</span>
            <Sparkles className="w-4 h-4 text-pink-300" />
          </div>
          <div className="text-3xl font-black text-pink-200 drop-shadow-xs">
            {userProgress.customTutorials.length}
          </div>
          <p className="text-[11px] text-slate-300 font-medium pt-1">
            Ejemplos propios evaluados por IA.
          </p>
        </div>
      </div>

      {/* Daily Notifications Motivation Settings Box */}
      <div className="glass-card border border-white/20 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-3 border-b border-white/15 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 text-indigo-300 flex items-center justify-center shadow-inner">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white">Notificaciones Diarias de Motivación</h3>
            <p className="text-xs text-slate-300 font-medium">
              Recibe recordatorios amigables en tu dispositivo para mantener tu racha y hábito activo.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-slate-300" />
            <span className="text-xs font-bold text-slate-200">Hora del recordatorio:</span>
            <input
              type="time"
              value={notifTime}
              onChange={(e) => setNotifTime(e.target.value)}
              className="glass border border-white/20 rounded-xl px-3.5 py-1.5 text-xs text-white font-bold focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTestNotification}
              className="px-3.5 py-2.5 rounded-2xl glass hover:bg-white/20 text-slate-200 text-xs font-bold transition-all border border-white/15"
            >
              {testSent ? '¡Notificación enviada! 🔔' : 'Probar Notificación'}
            </button>

            <button
              onClick={handleEnableNotifications}
              className={`px-5 py-2.5 rounded-2xl font-extrabold text-xs transition-all shadow-md border border-white/20 ${
                userProgress.notificationsEnabled
                  ? 'bg-emerald-500 text-white'
                  : 'bg-indigo-500 hover:bg-indigo-400 text-white'
              }`}
            >
              {userProgress.notificationsEnabled
                ? 'Notificaciones Activadas ✓'
                : 'Activar Notificaciones Diarias'}
            </button>
          </div>
        </div>
      </div>

      {/* Achievements / Badges Grid */}
      <div className="glass-card border border-white/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-center gap-3 border-b border-white/15 pb-4">
          <Award className="w-6 h-6 text-amber-300" />
          <div>
            <h3 className="text-xl font-black text-white">Logros e Insignias (Badges)</h3>
            <p className="text-xs text-slate-300 font-medium">
              Desbloquea insignias a medida que practicas, ganas juegos y completas lecciones.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INITIAL_BADGES.map((badge) => {
            const isUnlocked = userProgress.unlockedBadges.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
                  isUnlocked
                    ? 'bg-white/15 border-white/25 text-amber-200 shadow-md backdrop-blur-md'
                    : 'bg-white/5 border-white/10 text-slate-400 opacity-60'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold shrink-0 border ${
                    isUnlocked
                      ? 'bg-amber-400 text-slate-950 border-white/30 shadow-md'
                      : 'bg-white/10 text-slate-500 border-white/10'
                  }`}
                >
                  <Award className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-white">{badge.name}</span>
                    {isUnlocked && (
                      <span className="px-2 py-0.5 text-[9px] font-black bg-amber-400/20 text-amber-200 border border-amber-300/30 rounded-full">
                        Desbloqueado ✓
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 font-medium">{badge.description}</p>
                  <div className="text-[10px] text-slate-300 italic">Requisito: {badge.requirement}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Saved Custom Tutorials Section */}
      {userProgress.customTutorials.length > 0 && (
        <div className="glass-card border border-white/20 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center gap-3 border-b border-white/15 pb-4">
            <BookOpen className="w-6 h-6 text-purple-300" />
            <div>
              <h3 className="text-xl font-black text-white">Mis Ejemplos y Tutoriales Guardados</h3>
              <p className="text-xs text-slate-300 font-medium">
                Revisa tus propias creaciones con el feedback dado por la IA.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {userProgress.customTutorials.map((tut) => (
              <div
                key={tut.id}
                className="p-4 rounded-2xl glass border border-white/15 space-y-2 backdrop-blur-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-purple-200">{tut.title}</span>
                  {tut.score && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                      Puntaje IA: {tut.score}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-100 font-mono bg-slate-950/40 p-3 rounded-xl border border-white/10">
                  {tut.content}
                </p>
                {tut.feedback && (
                  <p className="text-[11px] text-slate-300 italic font-medium">💡 Feedback: {tut.feedback}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
