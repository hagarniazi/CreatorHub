export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 p-8">
      <div className="h-10 w-64 bg-slate-200 rounded animate-pulse" />

      <div className="h-5 w-96 max-w-full bg-slate-200 rounded animate-pulse" />

      <div className="h-5 w-80 max-w-full bg-slate-200 rounded animate-pulse" />

      <div className="h-12 w-32 bg-slate-200 rounded animate-pulse mt-4" />
    </div>
  );
}
