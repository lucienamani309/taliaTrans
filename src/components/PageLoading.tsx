export const PageLoading = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
    <p className="text-sm text-slate-400">Loading...</p>
  </div>
);
