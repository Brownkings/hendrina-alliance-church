import React from 'react';
import { Check } from 'lucide-react';

interface SelectableCardProps {
  selected: boolean;
  onSelect: () => void;
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  icon?: React.ReactNode;
  accent?: 'alliance' | 'crimson';
  className?: string;
}

export const SelectableCard: React.FC<SelectableCardProps> = ({
  selected,
  onSelect,
  title,
  subtitle,
  description,
  badge,
  icon,
  accent = 'alliance',
  className = ''
}) => {
  const isCrimson = accent === 'crimson';
  const activeBg = isCrimson ? 'bg-[#b91c1c] border-[#b91c1c]' : 'bg-alliance-600 border-alliance-600';
  const badgeActive = 'bg-white/20 text-white';
  const badgeIdle = isCrimson ? 'bg-crimson-50 text-crimson-700' : 'bg-alliance-50 text-alliance-700';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 ease-out flex items-start gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 focus-visible:ring-offset-2 ${
        selected
          ? `${activeBg} text-white shadow-lg shadow-alliance-950/15 -translate-y-0.5`
          : 'bg-cream-50/70 border-cream-200 text-slate-800 hover:bg-white hover:border-alliance-300 hover:shadow-soft'
      } ${className}`}
    >
      {icon && (
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
            selected
              ? 'bg-white/20 text-white'
              : isCrimson
              ? 'bg-crimson-50 text-crimson-700 group-hover:bg-crimson-100'
              : 'bg-alliance-50 text-alliance-600 group-hover:bg-alliance-100'
          }`}
        >
          {icon}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`font-bold text-sm sm:text-base transition-colors ${
              selected ? 'text-white' : 'text-alliance-900'
            }`}
          >
            {title}
          </span>
          {badge && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                selected ? badgeActive : badgeIdle
              }`}
            >
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <p
            className={`text-xs font-semibold mt-0.5 transition-colors ${
              selected ? 'text-white/90' : isCrimson ? 'text-crimson-700' : 'text-alliance-600'
            }`}
          >
            {subtitle}
          </p>
        )}
        {description && (
          <p
            className={`text-xs mt-1 leading-relaxed transition-colors ${
              selected ? 'text-white/85' : 'text-slate-500'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 ${
          selected
            ? 'border-white bg-white text-alliance-700 scale-105'
            : 'border-slate-300 bg-white group-hover:border-alliance-400'
        }`}
      >
        <Check
          className={`w-3.5 h-3.5 stroke-[3] transition-transform duration-200 ${
            selected ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
        />
      </div>
    </button>
  );
};
