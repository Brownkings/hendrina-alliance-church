import React from 'react';

interface AssembledLinkProps {
  active?: boolean;
  underlineColor?: 'crimson' | 'alliance' | 'white';
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLElement>;
  title?: string;
  'aria-label'?: string;
  'aria-haspopup'?: React.AriaAttributes['aria-haspopup'];
  'aria-expanded'?: React.AriaAttributes['aria-expanded'];
  children: React.ReactNode;
}

export const AssembledLink: React.FC<AssembledLinkProps> = ({
  active = false,
  underlineColor = 'crimson',
  href,
  target,
  rel,
  className = '',
  style,
  children,
  ...rest
}) => {
  const hex =
    underlineColor === 'alliance'
      ? '#15438b'
      : underlineColor === 'white'
      ? '#ffffff'
      : '#b91c1c';

  const sharedClass = `assembled-link pb-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 rounded ${className}`;
  const sharedStyle = { ['--underline-color' as string]: hex, ...style };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        data-active={active ? 'true' : 'false'}
        style={sharedStyle}
        className={sharedClass}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      data-active={active ? 'true' : 'false'}
      style={sharedStyle}
      className={sharedClass}
      {...rest}
    >
      {children}
    </button>
  );
};
