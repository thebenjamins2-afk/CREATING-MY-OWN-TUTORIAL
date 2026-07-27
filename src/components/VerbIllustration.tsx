import React from 'react';
import { Verb } from '../types';
import { Sparkles, Utensils, Laptop, Sparkle, Hammer, Heart, Briefcase, Zap, Layers } from 'lucide-react';

interface VerbIllustrationProps {
  verb: Verb;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showCategoryBadge?: boolean;
}

const CATEGORY_STYLES: Record<string, { bg: string; border: string; text: string; icon: React.FC<{ className?: string }> }> = {
  cocina: { bg: 'from-amber-950/80 via-amber-900/40 to-slate-950', border: 'border-amber-400/40', text: 'text-amber-300', icon: Utensils },
  tecnologia: { bg: 'from-cyan-950/80 via-blue-900/40 to-slate-950', border: 'border-cyan-400/40', text: 'text-cyan-300', icon: Laptop },
  limpieza: { bg: 'from-teal-950/80 via-emerald-900/40 to-slate-950', border: 'border-teal-400/40', text: 'text-teal-300', icon: Sparkle },
  manualidades: { bg: 'from-pink-950/80 via-rose-900/40 to-slate-950', border: 'border-pink-400/40', text: 'text-pink-300', icon: Hammer },
  personal: { bg: 'from-emerald-950/80 via-teal-900/40 to-slate-950', border: 'border-emerald-400/40', text: 'text-emerald-300', icon: Heart },
  oficina: { bg: 'from-indigo-950/80 via-purple-900/40 to-slate-950', border: 'border-indigo-400/40', text: 'text-indigo-300', icon: Briefcase },
  generales: { bg: 'from-slate-900 via-slate-800 to-slate-950', border: 'border-slate-400/40', text: 'text-slate-300', icon: Zap },
  phrasal: { bg: 'from-fuchsia-950/80 via-purple-900/40 to-slate-950', border: 'border-fuchsia-400/40', text: 'text-fuchsia-300', icon: Layers },
};

export const VerbIllustration: React.FC<VerbIllustrationProps> = ({
  verb,
  size = 'md',
  className = '',
  showCategoryBadge = true,
}) => {
  const catStyle = CATEGORY_STYLES[verb.category] || CATEGORY_STYLES.generales;
  const CategoryIcon = catStyle.icon;

  const sizeClasses = {
    sm: 'w-12 h-12 rounded-xl text-xs p-1',
    md: 'w-24 h-24 sm:w-28 sm:h-28 rounded-2xl text-sm p-3',
    lg: 'w-32 h-32 sm:w-40 sm:h-40 rounded-3xl text-base p-4',
    xl: 'w-44 h-44 sm:w-52 sm:h-52 rounded-3xl text-lg p-5',
  }[size];

  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${catStyle.bg} border-2 backdrop-blur-md shadow-2xl overflow-hidden group transition-all duration-300 hover:scale-105 ${catStyle.border} ${sizeClasses} ${className}`}
    >
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Category Icon */}
      <CategoryIcon className={`w-8 h-8 sm:w-10 sm:h-10 mb-1.5 ${catStyle.text} drop-shadow-md group-hover:scale-110 transition-transform`} />

      {/* Verb English Name */}
      <span className="font-black text-white tracking-tight capitalize text-center text-sm sm:text-base drop-shadow-sm px-1 line-clamp-1">
        {verb.english}
      </span>

      {/* Category Tag Badge */}
      {showCategoryBadge && (
        <span className={`mt-1.5 text-[9px] font-black uppercase tracking-wider bg-slate-950/80 px-2 py-0.5 rounded-full border border-white/10 ${catStyle.text} shadow-sm`}>
          {verb.category}
        </span>
      )}
    </div>
  );
};

