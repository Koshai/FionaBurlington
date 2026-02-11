/**
 * Reusable loading skeleton components.
 */

/** Single skeleton box with pulse animation */
export function Skeleton({ className = '', ...props }) {
  return (
    <div
      className={`bg-[var(--color-brand)]/10 animate-pulse rounded ${className}`}
      {...props}
    />
  );
}

/** Product card skeleton */
export function ProductCardSkeleton() {
  return (
    <div className="space-y-3">
      <Skeleton className="aspect-[3/4]" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

/** Grid of product card skeletons */
export function ProductGridSkeleton({ count = 8, columns = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' }) {
  return (
    <div className={`grid ${columns} gap-6`}>
      {[...Array(count)].map((_, i) => (
        <Skeleton key={i} className="aspect-[3/4]" />
      ))}
    </div>
  );
}

/** Product detail page skeleton */
export function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <Skeleton className="aspect-[3/4]" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-24" />
        </div>
      </div>
    </div>
  );
}
