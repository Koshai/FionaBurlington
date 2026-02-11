/**
 * Star rating display component.
 * Shows filled/empty stars for a given rating.
 */
export function StarRating({ rating, size = 'md', showValue = false, className = '' }) {
  const stars = [];
  const rounded = Math.round(rating * 2) / 2; // round to nearest 0.5

  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rounded)) {
      stars.push('★'); // full star
    } else if (i - 0.5 === rounded) {
      stars.push('★'); // treat half as full for simplicity
    } else {
      stars.push('☆'); // empty star
    }
  }

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  };

  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      <span className={`text-[var(--color-accent)] ${sizeClasses[size] || sizeClasses.md}`}>
        {stars.join('')}
      </span>
      {showValue && (
        <span className="text-sm text-[var(--color-brand-muted)] ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
