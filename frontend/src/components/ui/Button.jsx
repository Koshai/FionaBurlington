export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--color-cream)] disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-muted)] focus:ring-[var(--color-brand)]',
    secondary: 'border border-[var(--color-brand)] text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white focus:ring-[var(--color-brand)]',
    accent: 'bg-[var(--color-accent)] text-white hover:opacity-90 focus:ring-[var(--color-accent)]',
    ghost: 'text-[var(--color-brand)] hover:bg-[var(--color-peach)]/40 focus:ring-[var(--color-brand)]',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
