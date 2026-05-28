import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'outline';
  className?: string;
};

export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const styles =
    variant === 'outline'
      ? 'border-2 border-[#0D0D0D] bg-transparent text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white'
      : 'bg-[#E8520A] text-white hover:bg-[#C4400A]';

  const base = `inline-flex items-center justify-center font-display text-sm font-bold
    tracking-[.08em] uppercase px-6 py-3 rounded-[2px] transition-all duration-200
    active:scale-[.99] ${styles} ${className}`;

  if (href) {
    return (
      <a href={href} className={base}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base}>
      {children}
    </button>
  );
}