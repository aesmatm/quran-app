export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <div className="mb-12 text-center">
          <div className="mb-4 h-16 w-64 animate-pulse rounded-lg bg-slate-800 mx-auto" />
          <div className="mb-2 h-8 w-48 animate-pulse rounded-lg bg-slate-800 mx-auto" />
          <div className="h-6 w-96 animate-pulse rounded-lg bg-slate-800 mx-auto" />
        </div>

        {/* Grid Skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-xl bg-slate-800/50"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

