import { Home, Search } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Sidebar from './Sidebar'
import Player from './Player'

export default function AppShell({ children, playlists = [], onCreatePlaylist, onSelectPlaylist, onNavigateHome, onNavigatePlaylists }) {
  return <div className="min-h-screen bg-black text-white">
    <Sidebar playlists={playlists} onCreatePlaylist={onCreatePlaylist} onSelectPlaylist={onSelectPlaylist} onNavigateHome={onNavigateHome} onNavigatePlaylists={onNavigatePlaylists} />
    <main className="min-h-screen pb-32 md:ml-72">{children}</main>
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-zinc-800 bg-black px-3 py-2 md:hidden">
      <NavLink to="/" end onClick={onNavigateHome} className={({ isActive }) => `flex flex-col items-center gap-1 px-5 py-1 text-xs ${isActive ? 'text-[#1ed760]' : 'text-zinc-400'}`}><Home size={18} /> Início</NavLink>
      <button type="button" onClick={onNavigateHome} className="flex flex-col items-center gap-1 px-5 py-1 text-xs text-zinc-400"><Search size={18} /> Explorar</button>
    </nav>
    <Player />
  </div>
}
