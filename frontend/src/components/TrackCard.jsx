import { ExternalLink, Heart, ListPlus, Play } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

export default function TrackCard({ track, favorite, onFavorite, onAdd, onCreatePlaylist }) {
  const { current, playing, play } = usePlayer()
  const active = current?.id === track.id && current?.source === track.source
  const cover = track.album?.cover_url || track.cover_url
  return <article className="group flex items-center gap-3 rounded-xl border border-[#292929] bg-[#151515] p-3 transition hover:border-[#424242] hover:bg-[#1b1b1b]">
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#303030] to-[#0d0d0d]">{cover ? <img src={cover} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-xl font-black text-[#5b5b5b]">♪</div>}<button onClick={() => play({ ...track, audio_url: track.preview_url || track.audio_url, album: { ...track.album, artist: track.artist || track.album?.artist } })} className="absolute inset-0 grid place-items-center bg-black/65 text-white opacity-0 transition group-hover:opacity-100" aria-label={`Tocar ${track.title}`}><Play size={19} fill="currentColor" /></button></div>
    <div className="min-w-0 flex-1"><h3 className={`truncate text-sm font-semibold ${active ? 'text-[#1ed760]' : 'text-white'}`}>{track.title}</h3><p className="truncate text-xs text-[#a0a0a0]">{track.artist?.name || track.album?.artist?.name} · {track.album?.title || 'Faixa local'}</p><p className="mt-1 text-[11px] text-[#777]">{track.duration_formatted || (track.duration_seconds ? `${Math.floor(track.duration_seconds / 60)}:${String(track.duration_seconds % 60).padStart(2, '0')}` : 'preview 30s')}</p></div>
    <div className="flex items-center gap-1"><button onClick={() => onFavorite(track)} className={`rounded-lg p-2 transition ${favorite ? 'text-[#1ed760]' : 'text-[#777] hover:text-white'}`} title="Favoritar"><Heart size={17} fill={favorite ? 'currentColor' : 'none'} /></button><button onClick={() => onAdd(track)} className="rounded-lg p-2 text-[#777] transition hover:text-white" title="Adicionar à playlist"><ListPlus size={17} /></button>{track.deezer_url && <a href={track.deezer_url} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-[#777] hover:text-white" title="Abrir no Deezer"><ExternalLink size={16} /></a>}</div>
    {active && playing && <span className="sr-only">Tocando agora</span>}
    {!onAdd && <button onClick={onCreatePlaylist} className="sr-only">Criar playlist</button>}
  </article>
}
