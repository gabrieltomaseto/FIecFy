import { Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Topbar({ query, onQueryChange, onSubmit }) {
  const { user } = useAuth()
  return <header className="sticky top-0 z-20 border-b border-zinc-800 bg-black/95 px-5 py-4 backdrop-blur-xl md:px-8">
    <div className="mx-auto flex max-w-[1440px] items-center gap-4">
      <form onSubmit={onSubmit} className="flex max-w-xl flex-1 items-center gap-3 rounded-full border border-zinc-800 bg-[#181818] px-4 py-2.5 transition focus-within:border-[#1ed760]"><Search size={18} className="shrink-0 text-zinc-400" /><input value={query} onChange={(event) => onQueryChange(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" placeholder="Buscar recomendações" /></form>
      <div className="ml-auto flex items-center gap-3"><div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-[#181818] px-2.5 py-1.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#1ed760] text-xs font-bold text-black">{user?.name?.slice(0, 1)?.toUpperCase() || 'F'}</span><span className="hidden max-w-32 truncate text-xs text-zinc-300 sm:block">{user?.name || 'Ouvinte'}</span></div></div>
    </div>
  </header>
}
