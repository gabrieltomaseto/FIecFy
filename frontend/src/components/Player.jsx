import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'
import styles from './Player.module.css'

function time(value) {
  const seconds = Math.floor(value || 0)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export default function Player() {
  const { current, playing, progress, duration, volume, setVolume, error, queueIndex, queueLength, toggle, next, previous, seek } = usePlayer()
  const cover = current?.album?.cover_url || current?.album?.cover_medium || current?.cover_url
  const artistName = typeof current?.artist === 'string'
    ? current.artist
    : current?.artist?.name || current?.album?.artist?.name || 'O próximo som começa aqui'
  const hasQueue = queueLength > 0 && queueIndex >= 0
  const canGoNext = hasQueue && queueIndex < queueLength - 1

  return (
    <footer className="fixed bottom-[56px] left-0 right-0 z-20 h-20 border-t border-zinc-800 bg-black px-4 md:bottom-0 md:left-72">
      <div className="mx-auto flex h-full items-center">
        <div className="hidden w-1/3 min-w-0 items-center gap-3 sm:flex">
          <div className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-zinc-900 ${current ? styles.active : ''}`}>
            {cover ? <img src={cover} alt="" className="h-full w-full object-cover" /> : <DiscIcon />}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{current?.title || 'Escolha uma faixa'}</p>
            <p className={`truncate text-xs ${error ? 'text-amber-300' : 'text-zinc-400'}`} title={error || artistName}>{error || artistName}</p>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-1 sm:w-1/3">
          <div className="flex items-center gap-4">
            <button type="button" onClick={previous} disabled={!current} aria-label="Tocar faixa anterior" title="Faixa anterior" className="text-zinc-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-30">
              <SkipBack size={15} />
            </button>
            <button type="button" onClick={toggle} disabled={!current} aria-label={playing ? 'Pausar' : 'Tocar'} className="grid h-9 w-9 place-items-center rounded-full bg-[#1ed760] text-black disabled:opacity-40">
              {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <button type="button" onClick={next} disabled={!canGoNext} aria-label="Tocar próxima faixa" title="Próxima faixa" className="text-zinc-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-30">
              <SkipForward size={15} />
            </button>
            <div className="flex items-center gap-1 text-zinc-400 sm:hidden">
              {volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <input aria-label="Volume" title={`Volume ${Math.round(volume * 100)}%`} type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(event.target.value)} className="range-lime w-14 cursor-pointer" />
            </div>
          </div>
          <div className="flex w-full max-w-lg items-center gap-2 text-[10px] text-zinc-400">
            <span>{time(progress)}</span>
            <input aria-label="Progresso da música" type="range" min="0" max={duration || 1} step="1" value={Math.min(progress, duration || 1)} onChange={(event) => seek(event.target.value)} disabled={!current || duration <= 0} className="range-lime h-1 w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-40" />
            <span>{time(duration)}</span>
          </div>
        </div>

        <div className="hidden w-1/3 items-center justify-end gap-2 text-zinc-400 md:flex">
          {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          <input aria-label="Volume" title={`Volume ${Math.round(volume * 100)}%`} type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(event.target.value)} className="range-lime w-24 cursor-pointer" />
        </div>
      </div>
    </footer>
  )
}

function DiscIcon() {
  return <span className="text-xl text-zinc-500">◌</span>
}
