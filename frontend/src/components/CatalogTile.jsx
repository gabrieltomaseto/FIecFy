import { MoreHorizontal, Pause, Play, Plus } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

function formatDuration(value) {
  const seconds = Math.floor(Number(value) || 0)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export default function CatalogTile({ song, onAdd, queue, queueIndex }) {
  const { current, playing, play, playQueue, toggle, error } = usePlayer()
  const source = song.source || (song.preview_url ? 'deezer' : 'local')
  const currentSource = current?.source || (current?.preview_url ? 'deezer' : 'local')
  const active = currentSource === source && String(current?.id) === String(song.id)
  const cover = song.album?.cover_url || song.album?.cover_medium || song.cover_url
  const artistName = typeof song.artist === 'string' ? song.artist : song.artist?.name || song.album?.artist?.name || 'Artista Fiecfy'
  const selectSong = () => {
    if (active && playing) return toggle()
    return queue?.length ? playQueue(queue, queueIndex) : play(song)
  }
  return <article onClick={selectSong} onKeyDown={(event) => event.key === 'Enter' && selectSong()} role="button" tabIndex={0} className={`group cursor-pointer border border-transparent p-2.5 transition hover:border-zinc-700 hover:bg-[#181818] ${active ? 'border-[#1ed760]/40 bg-[#1ed760]/10' : ''}`}>
    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#28352d] to-[#202226]">{cover ? <img src={cover} alt={song.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" /> : <div className="grid h-full place-items-center text-5xl font-bold text-white/10">♪</div>}{source === 'deezer' && <span className="absolute left-2 top-2 rounded bg-black/75 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-zinc-200">Deezer · prévia</span>}<button type="button" onClick={(event) => { event.stopPropagation(); selectSong() }} aria-label={active && playing ? `Pausar ${song.title}` : `Tocar ${song.title}`} className="absolute bottom-2 right-2 grid h-10 w-10 place-items-center bg-[#1ed760] text-black shadow-xl transition hover:scale-105">{active && playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</button></div>
    <div className="mt-3 flex items-start justify-between gap-2 px-0.5"><div className="min-w-0"><h3 className={`truncate text-sm font-medium ${active ? 'text-[#1ed760]' : 'text-zinc-100'}`}>{song.title}</h3><p className="mt-1 truncate text-xs text-zinc-500">{artistName}</p></div><button type="button" onClick={(event) => { event.stopPropagation(); onAdd?.(song) }} className="shrink-0 border border-zinc-700 p-1.5 text-zinc-300 transition hover:border-[#1ed760] hover:text-[#1ed760]" aria-label="Adicionar à playlist"><Plus size={16} /></button></div>
    <div className="mt-2 flex items-center justify-between px-0.5 text-[11px] text-zinc-600"><span className="truncate">{song.album?.title || 'Single'}</span><span className="flex items-center gap-1"><MoreHorizontal size={12} />{song.duration_formatted || formatDuration(song.duration_seconds)}</span></div>{active && error && <p className="mt-2 text-[11px] text-amber-300">{error}</p>}
  </article>
}
