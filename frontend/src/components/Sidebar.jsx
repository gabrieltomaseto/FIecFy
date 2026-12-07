import { Compass, Library, LogOut, Plus, Radio } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Sidebar({ playlists, onCreatePlaylist, onSelectPlaylist, onNavigateHome, onNavigatePlaylists }) {
  const { user, logout } = useAuth()
  return <aside className="hidden border-r border-zinc-800 bg-black p-6 md:fixed md:inset-y-0 md:left-0 md:flex md:w-72 md:flex-col">
    <div className="mb-6 flex items-center justify-between md:mb-10"><div className="font-display text-xl font-bold tracking-[.12em] text-white">FIEC<span className="text-[#1ed760]">fy</span></div><Radio className="text-zinc-400 md:hidden" size={19} /></div>
    <nav className="flex gap-2 overflow-x-auto md:block md:space-y-3">
      <button type="button" onClick={onNavigateHome} className="flex shrink-0 items-center gap-4 bg-[#1ed760] px-4 py-3 text-sm font-semibold text-black"><Compass size={24} /> Descobrir</button>
      <button type="button" onClick={onNavigatePlaylists} className="flex shrink-0 items-center gap-4 px-4 py-3 text-sm font-semibold text-zinc-400 transition hover:text-white"><Library size={24} /> Minhas playlists</button>
    </nav>
    <div className="mt-8 hidden md:block"><div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[.18em] text-zinc-400"><span>Sua biblioteca</span><button onClick={onCreatePlaylist} className="p-1.5 text-[#1ed760] hover:bg-[#1ed760]/10" aria-label="Criar playlist"><Plus size={16} /></button></div><div className="space-y-1">{playlists.length ? playlists.map((playlist) => <button key={playlist.id} onClick={() => onSelectPlaylist(playlist)} className="flex w-full items-center gap-3 px-2 py-2 text-left text-sm text-zinc-400 transition hover:bg-zinc-900 hover:text-white"><span className="h-9 w-9 shrink-0 overflow-hidden bg-zinc-900">{playlist.cover ? <img src={playlist.cover} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-sm text-zinc-500">♫</span>}</span><span className="truncate">{playlist.name}</span></button>) : <p className="px-3 text-xs text-zinc-500">Crie sua primeira playlist.</p>}</div></div>
    <div className="mt-auto hidden items-center justify-between border-t border-zinc-800 pt-5 md:flex"><div className="min-w-0"><p className="truncate text-sm font-semibold text-white">{user?.name || 'Ouvinte'}</p><p className="truncate text-xs text-zinc-400">{user?.email}</p></div><button onClick={logout} className="p-2 text-zinc-400 hover:bg-red-400/10 hover:text-red-300" title="Sair"><LogOut size={17} /></button></div>
  </aside>
}
