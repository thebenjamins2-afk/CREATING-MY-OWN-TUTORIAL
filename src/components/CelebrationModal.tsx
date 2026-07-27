import React from 'react';
import { Award, Trophy, Sparkles, X, Flame } from 'lucide-react';

interface CelebrationModalProps {
  title: string;
  subtitle: string;
  description: string;
  iconType?: 'badge' | 'levelup' | 'streak';
  onClose: () => void;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  title,
  subtitle,
  description,
  iconType = 'badge',
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xl animate-fadeIn">
      <div className="glass-card border border-white/30 rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-200 hover:text-white rounded-full bg-white/10 border border-white/15"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Big Icon Header */}
        <div className="w-20 h-20 rounded-3xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-xl border border-white/40 animate-bounce">
          {iconType === 'levelup' ? (
            <Trophy className="w-10 h-10" />
          ) : iconType === 'streak' ? (
            <Flame className="w-10 h-10 text-slate-950 fill-slate-950" />
          ) : (
            <Award className="w-10 h-10" />
          )}
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-black tracking-widest text-amber-300">
            {subtitle}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-md">{title}</h3>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium">{description}</p>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 px-6 rounded-2xl bg-white/25 hover:bg-white/35 text-white font-black text-sm transition-all shadow-xl border border-white/30 backdrop-blur-md"
        >
          ¡Continuar Aprendiendo! 🚀
        </button>
      </div>
    </div>
  );
};
