export default function LoadingGrid() {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">{Array.from({ length: 12 }).map((_, index) => <div key={index} className="animate-pulse rounded-xl p-2.5"><div className="aspect-square rounded-lg bg-white/[0.06]" /><div className="mt-3 h-3 w-3/4 rounded bg-white/[0.08]" /><div className="mt-2 h-2.5 w-1/2 rounded bg-white/[0.05]" /></div>)}</div>
}
