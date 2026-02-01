export function Input({
  label,
  id,
  type = 'text',
  error,
  className = '',
  ...props
}) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-[var(--color-brand)] mb-1">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className="w-full px-3 py-2 border border-[var(--color-brand)]/20 rounded bg-[var(--color-cream)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent"
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
