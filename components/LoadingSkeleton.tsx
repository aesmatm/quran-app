export function SurahCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-slate-800/50 p-6 animate-pulse">
      <div className="mb-3 flex items-center justify-between">
        <div className="h-8 w-8 rounded bg-slate-700" />
        <div className="h-4 w-16 rounded bg-slate-700" />
      </div>
      <div className="mb-2 h-8 w-full rounded bg-slate-700" />
      <div className="mb-2 h-4 w-3/4 rounded bg-slate-700" />
      <div className="mt-3 flex gap-2">
        <div className="h-6 w-16 rounded-full bg-slate-700" />
        <div className="h-6 w-16 rounded-full bg-slate-700" />
      </div>
    </div>
  );
}

export function VerseSkeleton() {
  return (
    <div className="group rounded-xl bg-slate-800/50 p-6 animate-pulse">
      <div className="mb-3 flex items-center justify-between">
        <div className="h-8 w-8 rounded-full bg-slate-700" />
        <div className="h-4 w-12 rounded bg-slate-700" />
      </div>
      <div className="space-y-2">
        <div className="h-6 w-full rounded bg-slate-700" />
        <div className="h-6 w-5/6 rounded bg-slate-700 ml-auto" />
        <div className="h-6 w-4/6 rounded bg-slate-700 ml-auto" />
      </div>
    </div>
  );
}

