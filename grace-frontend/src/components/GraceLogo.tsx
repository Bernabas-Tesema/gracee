import React from 'react';

interface GraceLogoProps {
  variant?: 'light' | 'dark';
  showSubtext?: boolean;
}

export const GraceLogo: React.FC<GraceLogoProps> = ({
  variant = 'dark',
  showSubtext = false,
}) => {
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#0B192C]';
  const subtextColor = variant === 'light' ? 'text-slate-300' : 'text-slate-500';

  return (
    <div className="inline-flex items-center gap-2.5 select-none group">
      <img
        src="/images/grace-logo.jpg"
        alt="Grace Software Development PLC logo"
        className={`h-11 w-11 object-contain rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105 shrink-0 ${
          variant === 'light'
            ? 'bg-white p-0.5 ring-2 ring-[#38BDF8]/30'
            : 'bg-white p-0.5 ring-1 ring-slate-200'
        }`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${wordmarkColor}`}
        >
          GRACE
        </span>
        {showSubtext && (
          <span className={`text-[10px] font-bold tracking-widest uppercase mt-0.5 ${subtextColor}`}>
            Software &amp; Skill Center
          </span>
        )}
      </div>
    </div>
  );
};
