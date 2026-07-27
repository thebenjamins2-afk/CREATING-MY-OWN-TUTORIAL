import React from 'react';
import { ViewMode, UserProgress, UserProfile } from '../types';
import { KetsiLogo } from './KetsiLogo';
import {
  BookOpen,
  Layers,
  Edit3,
  Volume2,
  Sparkles,
  FileText,
  TrendingUp,
  Flame,
  VolumeX,
  Bell,
  Menu,
  X,
  Grid,
  User,
} from 'lucide-react';

interface NavbarProps {
  activeView: ViewMode;
  setActiveView: (view: ViewMode) => void;
  userProgress: UserProgress;
  userProfile: UserProfile | null;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  onOpenNotificationsModal: () => void;
  onOpenUserModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  userProgress,
  userProfile,
  soundEnabled,
  setSoundEnabled,
  onOpenNotificationsModal,
  onOpenUserModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'categories', label: 'Categorías', icon: Grid, highlight: true },
    { id: 'tutorial-workshop', label: '🛠️ Taller A2', icon: Sparkles, highlight: true, badge: 'Proyecto' },
    { id: 'verbs', label: 'Diccionario', icon: BookOpen },
    { id: 'flashcards', label: 'Tarjetas', icon: Layers },
    { id: 'quiz', label: 'Escribir', icon: Edit3 },
    { id: 'listening', label: 'Escuchar', icon: Volume2 },
    { id: 'grammar', label: 'Guía 7 Pasos', icon: FileText },
    { id: 'tutorials', label: 'Ejemplos PDF', icon: BookOpen },
    { id: 'progress', label: 'Mi Progreso', icon: TrendingUp },
  ];

  return (
    <header className="sticky top-0 z-40 glass-nav text-slate-100 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo - KETSI Learning Center & App Name */}
          <div
            onClick={() => setActiveView('verbs')}
            className="flex items-center gap-3 cursor-pointer group py-1"
          >
            <KetsiLogo size="md" showSubtext={true} />
            <div className="hidden md:flex flex-col border-l border-white/20 pl-3 my-0.5">
              <span className="text-xs font-black tracking-wider text-pink-300 uppercase">
                CREATING MY OWN TUTORIAL
              </span>
              <span className="text-[10px] text-slate-300 font-semibold">
                Guía e Instrucciones A2
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as ViewMode)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all relative ${
                    isActive
                      ? 'bg-white/20 text-white border border-white/30 shadow-lg backdrop-blur-md'
                      : item.highlight
                      ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-100 border border-purple-400/30 hover:border-purple-300/60 hover:bg-purple-500/40'
                      : 'text-slate-200 hover:text-white hover:bg-white/10 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-300' : item.highlight ? 'text-pink-300' : 'text-slate-300'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Progress Stats & Quick Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* User Profile Badge */}
            <button
              onClick={onOpenUserModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 backdrop-blur border border-purple-400/30 text-white font-extrabold text-xs transition-all shadow-md"
              title="Perfil de Usuario / Cambiar Cuenta"
            >
              <span className="text-base">{userProfile?.avatar || '🎓'}</span>
              <span className="hidden md:inline max-w-[90px] truncate">{userProfile?.name || 'Usuario'}</span>
            </button>

            {/* Streak */}
            <div
              onClick={() => setActiveView('progress')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/10 backdrop-blur border border-white/20 text-amber-300 font-extrabold text-xs cursor-pointer hover:bg-white/20 transition-all shadow-md"
              title="Racha Diaria"
            >
              <Flame className="w-4 h-4 fill-amber-400 text-amber-400 animate-pulse" />
              <span>{userProgress.streak}d</span>
            </div>

            {/* Level & XP Badge */}
            <div
              onClick={() => setActiveView('progress')}
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-indigo-500/20 backdrop-blur border border-indigo-400/30 text-indigo-100 text-xs font-extrabold cursor-pointer hover:bg-indigo-500/30 transition-all shadow-md"
              title="Puntos de Experiencia (XP)"
            >
              <span className="w-5 h-5 rounded-full bg-indigo-500 text-white text-[10px] flex items-center justify-center font-black shadow-sm">
                {userProgress.level}
              </span>
              <span>{userProgress.xp} XP</span>
            </div>

            {/* Daily Reminder Notifications Modal */}
            <button
              onClick={onOpenNotificationsModal}
              className={`p-2 rounded-2xl border transition-all relative ${
                userProgress.notificationsEnabled
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/30 shadow-md'
                  : 'bg-white/10 border-white/20 text-slate-200 hover:bg-white/20'
              }`}
              title="Notificaciones Diarias de Motivación"
            >
              <Bell className="w-4 h-4" />
              {userProgress.notificationsEnabled && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>

            {/* Mute/Unmute Audio */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-2xl bg-white/10 border border-white/20 text-slate-200 hover:bg-white/20 transition-all"
              title={soundEnabled ? 'Efectos de sonido activados' : 'Sonido silenciado'}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-indigo-300" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-2xl bg-white/10 border border-white/20 text-slate-200 hover:bg-white/20"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/20 bg-indigo-950/80 backdrop-blur-xl p-4 space-y-2 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-xs">
              <span className="text-slate-300">Nivel:</span>{' '}
              <strong className="text-indigo-200 font-black">Lvl {userProgress.level}</strong> ({userProgress.xp} XP)
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-xs">
              <span className="text-slate-300">Racha:</span>{' '}
              <strong className="text-amber-300 font-black">{userProgress.streak} días 🔥</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id as ViewMode);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-white/20 border border-white/30 text-white'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto px-1.5 py-0.5 text-[10px] bg-amber-400/20 text-amber-300 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
