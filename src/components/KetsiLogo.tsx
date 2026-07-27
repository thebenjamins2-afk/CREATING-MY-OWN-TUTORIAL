import React from 'react';
import ketsiLogoImg from '../assets/images/ketsi_logo_1785140031351.jpg';

interface KetsiLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtext?: boolean;
  className?: string;
  iconOnly?: boolean;
}

export const KetsiLogo: React.FC<KetsiLogoProps> = ({
  size = 'md',
  showSubtext = true,
  className = '',
  iconOnly = false,
}) => {
  const sizeClasses = {
    sm: { icon: 'w-8 h-8', title: 'text-base', sub: 'text-[8px]', gap: 'gap-2' },
    md: { icon: 'w-10 h-10', title: 'text-xl', sub: 'text-[9px]', gap: 'gap-2.5' },
    lg: { icon: 'w-14 h-14', title: 'text-2xl', sub: 'text-xs', gap: 'gap-3.5' },
    xl: { icon: 'w-20 h-20', title: 'text-3xl', sub: 'text-sm', gap: 'gap-4' },
  }[size];

  return (
    <div className={`flex items-center ${sizeClasses.gap} ${className}`}>
      {/* KETSI Symbol Icon Badge */}
      <div className={`${sizeClasses.icon} rounded-2xl bg-white p-0.5 border border-white/30 shadow-lg shadow-pink-500/20 flex items-center justify-center shrink-0 overflow-hidden`}>
        <img
          src={ketsiLogoImg}
          alt="KETSI Learning Center Logo"
          className="w-full h-full object-contain rounded-xl"
        />
      </div>

      {!iconOnly && (
        <div className="flex flex-col justify-center">
          <div className={`font-black tracking-tight text-white leading-none ${sizeClasses.title}`}>
            KETSI
          </div>
          {showSubtext && (
            <div className={`font-black tracking-[0.22em] uppercase text-[#E6007A] leading-tight mt-1 ${sizeClasses.sub}`}>
              LEARNING CENTER
            </div>
          )}
        </div>
      )}
    </div>
  );
};
