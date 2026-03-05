export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        <div className="flex flex-col items-center gap-2">
          <div className="loading-shimmer w-32 h-4 bg-muted rounded"></div>
          <div className="loading-shimmer w-24 h-3 bg-muted/60 rounded"></div>
        </div>
      </div>
    </div>
  )
}
