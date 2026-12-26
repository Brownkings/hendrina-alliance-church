import React, { useEffect, useRef } from 'react';

interface DrawnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  focusColor?: 'alliance' | 'crimson';
}

export const DrawnInput: React.FC<DrawnInputProps> = ({
  label,
  focusColor = 'alliance',
  className = '',
  id,
  ...props
}) => {
  const colorHex = focusColor === 'crimson' ? '#b91c1c' : '#15438b';
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <div
        className="drawn-line-track rounded-t-xl"
        style={{ ['--focus-color' as string]: colorHex }}
      >
        <input
          id={id}
          className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border-b-2 border-slate-200 rounded-t-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-alliance-50/30 transition-colors ${className}`}
          {...props}
        />
        <span className="drawn-line" />
      </div>
    </div>
  );
};

interface ResizingTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  minRows?: number;
  maxHeight?: number;
  focusColor?: 'alliance' | 'crimson';
}

export const ResizingTextarea: React.FC<ResizingTextareaProps> = ({
  label,
  minRows = 2,
  maxHeight = 280,
  focusColor = 'alliance',
  className = '',
  value,
  onChange,
  id,
  ...props
}) => {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const colorHex = focusColor === 'crimson' ? '#b91c1c' : '#15438b';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [value, maxHeight]);

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <div
        className="drawn-line-track rounded-t-xl"
        style={{ ['--focus-color' as string]: colorHex }}
      >
        <textarea
          ref={ref}
          id={id}
          rows={minRows}
          value={value}
          onChange={e => {
            const el = e.currentTarget;
            el.style.height = 'auto';
            el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
            onChange?.(e);
          }}
          className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border-b-2 border-slate-200 rounded-t-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-alliance-50/30 transition-colors resize-none overflow-y-auto ${className}`}
          {...props}
        />
        <span className="drawn-line" />
      </div>
    </div>
  );
};

interface ResizingBlankInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  status?: 'idle' | 'correct' | 'wrong';
}

export const ResizingBlankInput: React.FC<ResizingBlankInputProps> = ({
  status = 'idle',
  value = '',
  placeholder = 'type here',
  className = '',
  ...props
}) => {
  const strVal = String(value);
  const widthCh = Math.max(placeholder.length + 2, strVal.length + 2, 11);

  const colorClasses =
    status === 'correct'
      ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
      : status === 'wrong'
      ? 'border-crimson-600 bg-crimson-50 text-crimson-700'
      : 'border-alliance-300 bg-alliance-50/40 text-alliance-900 focus:bg-white';

  const focusHex = status === 'correct' ? '#059669' : status === 'wrong' ? '#b91c1c' : '#15438b';

  return (
    <span
      className="drawn-line-track inline-block align-baseline"
      style={{ ['--focus-color' as string]: focusHex }}
    >
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        style={{ width: `${widthCh}ch` }}
        className={`px-2.5 py-0.5 text-center font-semibold border-b-2 rounded-t text-sm focus:outline-none transition-[width,background-color,border-color] duration-200 max-w-[260px] ${colorClasses} ${className}`}
        {...props}
      />
      <span className="drawn-line" />
    </span>
  );
};

interface DrawnSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  focusColor?: 'alliance' | 'crimson';
}

export const DrawnSelect: React.FC<DrawnSelectProps> = ({
  label,
  focusColor = 'alliance',
  className = '',
  id,
  children,
  ...props
}) => {
  const colorHex = focusColor === 'crimson' ? '#b91c1c' : '#15438b';
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 mb-1.5">
          {label}
        </label>
      )}
      <div
        className="drawn-line-track rounded-t-xl"
        style={{ ['--focus-color' as string]: colorHex }}
      >
        <select
          id={id}
          className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border-b-2 border-slate-200 rounded-t-xl text-sm font-medium text-slate-900 focus:outline-none focus:bg-alliance-50/30 transition-colors cursor-pointer ${className}`}
          {...props}
        >
          {children}
        </select>
        <span className="drawn-line" />
      </div>
    </div>
  );
};
