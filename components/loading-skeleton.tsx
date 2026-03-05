export function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="space-y-8">
        {/* Header skeleton */}
        <div className="h-16 bg-muted rounded-lg"></div>

        {/* Hero skeleton */}
        <div className="space-y-4">
          <div className="h-12 bg-muted rounded-lg w-3/4"></div>
          <div className="h-6 bg-muted rounded-lg w-1/2"></div>
          <div className="h-10 bg-muted rounded-lg w-32"></div>
        </div>

        {/* Content skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="h-48 bg-muted rounded-lg"></div>
              <div className="h-6 bg-muted rounded-lg"></div>
              <div className="h-4 bg-muted rounded-lg w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
