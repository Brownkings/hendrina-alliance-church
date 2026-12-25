import React from 'react';

interface AssembledLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  underlineColor?: 'crimson' | 'alliance' | 'white';
  children: React.ReactNode;
}

export const AssembledLink: React.FC<AssembledLinkProps> = ({
  active = false,
  underlineColor = 'crimson',
  className = '',
  style,
  children,
  ...props
}) => {
  const hex =
    underlineColor === 'alliance'
      ? '#15438b'
      : underlineColor === 'white'
      ? '#ffffff'
      : '#b91c1c';

  return (
    <button
      type="button"
      data-active={active ? 'true' : 'false'}
      style={{ ['--underline-color' as string]: hex, ...style }}
      className={`assembled-link pb-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 rounded ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
