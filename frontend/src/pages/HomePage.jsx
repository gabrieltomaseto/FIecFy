import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, Pause, Play, Plus, RotateCcw, Trash2, X } from 'lucide-react'
import AppShell from '../components/AppShell'
import Topbar from '../components/Topbar'
import CatalogTile from '../components/CatalogTile'
import LoadingGrid from '../components/LoadingGrid'
import { usePlayer } from '../context/PlayerContext'
import api, { getMessage } from '../services/api'
import { addToPlaylist, readLibrary, removePlaylist, removeTrack, writeLibrary } from '../utils/library'
import { localTracks as fallbackLocalTracks } from '../data/localTracks'

function isSameTrack(left, right) {
  if (!left || !right) return false
  const source = (song) => song.source || (song.preview_url ? 'deezer' : 'local')
  return source(left) === source(right) && String(left.id) === String(right.id)
}

function trackIdentity(song) {
  const artist = typeof song?.artist === 'string' ? song.artist : song?.artist?.name || song?.album?.artist?.name || ''
  const normalize = (value) => String(value || '').trim().toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return `${normalize(song?.title)}::${normalize(artist)}`
}

const fallbackByIdentity = new Map(fallbackLocalTracks.map((song) => [trackIdentity(song), song]))
const discoveryQueries = ['rock', 'metal', 'indie rock', 'classic rock', 'pop brasileiro', 'MPB', 'samba', 'jazz', 'blues', 'electronic', 'punk rock', 'alternative metal', 'hip hop', 'funk brasileiro', 'sertanejo', 'lofi', 'acoustic', 'hard rock', 'R&B', 'reggae']

function randomDiscoveryQuery() {
  let previous = ''
  try { previous = localStorage.getItem('fiecfy_last_discovery_query') || '' } catch { /* storage may be disabled */ }
  const choices = discoveryQueries.filter((term) => term !== previous)
  const selected = choices[Math.floor(Math.random() * choices.length)] || discoveryQueries[0]
  try { localStorage.setItem('fiecfy_last_discovery_query', selected) } catch { /* storage may be disabled */ }
  return selected
}

function playablePlaylistTracks(tracks) {
  return tracks.map((song) => {
    const source = song.source || (song.preview_url ? 'deezer' : 'local')
    const fallback = source === 'local' ? fallbackByIdentity.get(trackIdentity(song)) : null
    return fallback
      ? { ...fallback, ...song, source: 'local', audio_url: fallback.audio_url }
      : { ...song, source: song.source || (song.preview_url ? 'deezer' : 'local') }
  })
}

function PlaylistDetail({ playlist, current, playing, onPlayAll, onPlayTrack, onRemoveTrack, onClose, onDelete }) {
  return <section className="mx-auto max-w-5xl">
    <button onClick={onClose} className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"><span aria-hidden="true">←</span> Voltar para recomendações</button>
    <div className="mb-8 flex flex-col gap-5 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end">
      <div className="grid h-40 w-40 shrink-0 place-items-center overflow-hidden rounded-md bg-gradient-to-br from-[#a6e3b8]/70 to-[#242424] shadow-xl">{playlist.cover ? <img src={playlist.cover} alt={`Capa da playlist ${playlist.name}`} className="h-full w-full object-cover" /> : <span className="text-6xl text-black">♫</span>}</div>
      <div className="min-w-0 flex-1"><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1ed760]">Sua biblioteca</p><h1 className="break-words text-3xl font-semibold tracking-[-0.045em] text-white md:text-5xl">{playlist.name}</h1><p className="mt-3 text-sm text-zinc-400">{playlist.tracks.length} {playlist.tracks.length === 1 ? 'faixa' : 'faixas'}</p></div>
      <div className="flex flex-wrap items-center gap-2"><button onClick={onPlayAll} disabled={!playlist.tracks.length} className="inline-flex items-center gap-2 rounded-md bg-[#1ed760] px-4 py-2.5 text-sm font-bold text-black transition hover:bg-[#a6e3b8] disabled:cursor-not-allowed disabled:opacity-40"><Play size={16} fill="currentColor" /> Tocar tudo</button><button onClick={onDelete} className="rounded-md border border-zinc-700 px-3 py-2.5 text-sm text-zinc-300 transition hover:border-red-400 hover:text-red-300"><Trash2 size={16} /></button></div>
    </div>
    {playlist.tracks.length ? <div className="divide-y divide-zinc-800/80">{playlist.tracks.map((song, index) => {
      const active = isSameTrack(current, song)
      const artist = typeof song.artist === 'string' ? song.artist : song.artist?.name || song.album?.artist?.name || 'Artista Fiecfy'
      return <div key={`${song.source || 'deezer'}-${song.id}-${index}`} className="group flex items-center gap-3 px-2 py-3 transition hover:bg-zinc-900/80">
        <button onClick={() => onPlayTrack(song, index)} className="grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-zinc-800 text-zinc-300 transition hover:bg-[#1ed760] hover:text-black" aria-label={active && playing ? `Pausar ${song.title}` : `Tocar ${song.title}`}>{active && playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}</button>
        <button onClick={() => onPlayTrack(song, index)} className="min-w-0 flex-1 text-left"><span className={`block truncate text-sm ${active ? 'text-[#1ed760]' : 'text-zinc-100'}`}>{song.title}</span><span className="mt-1 block truncate text-xs text-zinc-500">{artist}</span></button>
        <span className="hidden text-xs text-zinc-500 sm:block">{song.duration_formatted || (song.preview_url ? 'prévia' : '')}</span>
        <button onClick={() => onRemoveTrack(song)} className="rounded-md p-2 text-zinc-500 transition hover:bg-red-400/10 hover:text-red-300" aria-label={`Remover ${song.title} da playlist`}><Trash2 size={15} /></button>
      </div>
    })}</div> : <div className="rounded-md border border-dashed border-zinc-800 p-10 text-center text-sm text-zinc-500">Esta playlist ainda está vazia. Volte às recomendações para adicionar faixas.</div>}
  </section>
}

export default function HomePage() {
  const [songs, setSongs] = useState([])
  const [localSongs, setLocalSongs] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [library, setLibrary] = useState(readLibrary)
  const [selectedPlaylist, setSelectedPlaylist] = useState('')
  const [showCreate, setShowCreate] = useState(false)
  const [playlistName, setPlaylistName] = useState('')
  const [playlistCover, setPlaylistCover] = useState('')
  const [showPicker, setShowPicker] = useState(false)
  const [pendingTrack, setPendingTrack] = useState(null)
  const { current, playing, playQueue, toggle } = usePlayer()

  useEffect(() => { writeLibrary(library) }, [library])
  const selected = library.playlists.find((item) => item.id === selectedPlaylist)
  const normalizedDeezerSongs = songs.map((song) => ({ ...song, source: 'deezer' }))
  const localApiIdentities = new Set(localSongs.map(trackIdentity))
  const normalizedLocalSongs = [
    ...localSongs
      .filter((song) => song.audio_url && !song.audio_url.includes('fiecfy-demo-tone.wav'))
      .map((song) => {
        const fallback = fallbackByIdentity.get(trackIdentity(song))
        return { ...song, source: 'local', audio_url: fallback?.audio_url || song.audio_url }
      }),
    ...fallbackLocalTracks.filter((song) => !localApiIdentities.has(trackIdentity(song))),
  ].filter((song) => {
    const term = query.trim().toLocaleLowerCase()
    if (!term) return true
    const artist = typeof song.artist === 'string' ? song.artist : song.artist?.name || song.album?.artist?.name || ''
    return `${song.title || ''} ${song.album?.title || ''} ${artist}`.toLocaleLowerCase().includes(term)
  })
  const catalogSongs = [...normalizedDeezerSongs, ...normalizedLocalSongs]

  const loadRecommendations = useCallback(async (term = '') => {
    setLoading(true)
    setError('')
    try {
      const deezerQuery = term.trim() || randomDiscoveryQuery()
      const [deezerResult, localResult] = await Promise.allSettled([
        api.get('/deezer/search', { params: { q: deezerQuery, limit: 12 } }),
        api.get('/songs', { params: { per_page: 50 } }),
      ])
      const deezerAvailable = deezerResult.status === 'fulfilled'
      const localAvailable = localResult.status === 'fulfilled'
      setSongs(deezerAvailable ? (deezerResult.value.data.data || []) : [])
      setLocalSongs(localAvailable ? (localResult.value.data.data || []) : [])
      if (!deezerAvailable && !localAvailable) {
        setError('Não foi possível conectar às APIs; exibindo as faixas locais do projeto.')
      }
    } catch (requestError) {
      setError(getMessage(requestError, 'Não foi possível carregar as músicas.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => loadRecommendations(query), 250)
    return () => window.clearTimeout(timer)
  }, [query, loadRecommendations])

  function addTrack(song) {
    setPendingTrack(song)
    if (!library.playlists.length) { setShowCreate(true); return }
    setShowPicker(true)
  }

  function choosePlaylist(playlistId) {
    if (!pendingTrack) return
    setLibrary((current) => addToPlaylist(current, playlistId, pendingTrack))
    setSelectedPlaylist(String(playlistId))
    setPendingTrack(null)
    setShowPicker(false)
  }

  function removeSongFromPlaylist(playlistId, song) {
    setLibrary((current) => removeTrack(current, playlistId, song))
  }

  function playPlaylistTrack(playlist, song, index) {
    if (playing && isSameTrack(current, song)) return toggle()
    return playQueue(playablePlaylistTracks(playlist.tracks), index)
  }

  function playSelectedPlaylist(playlist) {
    return playQueue(playablePlaylistTracks(playlist.tracks), 0)
  }

  function createPlaylist(event) {
    event.preventDefault()
    const name = playlistName.trim()
    if (!name) return
    const playlist = { id: crypto.randomUUID(), name, cover: playlistCover, tracks: pendingTrack ? [{ ...pendingTrack, source: pendingTrack.source || (pendingTrack.preview_url ? 'deezer' : 'local') }] : [] }
    setLibrary((current) => ({ ...current, playlists: [playlist, ...current.playlists] }))
    setSelectedPlaylist(playlist.id)
    setPlaylistName('')
    setPlaylistCover('')
    setShowCreate(false)
    setPendingTrack(null)
  }

  function handleCover(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setPlaylistCover(String(reader.result))
    reader.readAsDataURL(file)
  }

  function deletePlaylist(id) {
    if (!window.confirm('Apagar esta playlist?')) return
    setLibrary((current) => removePlaylist(current, id))
    if (selectedPlaylist === id) setSelectedPlaylist('')
  }

  function navigateHome() {
    setSelectedPlaylist('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function navigatePlaylists() {
    setSelectedPlaylist('')
    window.setTimeout(() => document.getElementById('playlists')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  return <AppShell playlists={library.playlists} onCreatePlaylist={() => setShowCreate(true)} onSelectPlaylist={(playlist) => setSelectedPlaylist(playlist.id)} onNavigateHome={navigateHome} onNavigatePlaylists={navigatePlaylists}>
    <Topbar query={query} onQueryChange={setQuery} onSubmit={(event) => { event.preventDefault(); loadRecommendations(query) }} />
    <div className="mx-auto max-w-[1440px] px-5 py-8 md:px-8 md:py-10">
      {selected ? <PlaylistDetail
        playlist={selected}
        current={current}
        playing={playing}
        onPlayAll={() => playSelectedPlaylist(selected)}
        onPlayTrack={(song, index) => playPlaylistTrack(selected, song, index)}
        onRemoveTrack={(song) => removeSongFromPlaylist(selected.id, song)}
        onClose={navigateHome}
        onDelete={() => deletePlaylist(selected.id)}
      /> : <>
      <section className="mb-10 flex flex-col gap-4 border-b border-zinc-800 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1ed760]">Fiecfy · seu espaço musical</p><h1 className="text-3xl font-semibold tracking-[-0.045em] text-white md:text-[42px]">Recomendações para você</h1><p className="mt-2 max-w-xl text-sm text-zinc-400">Descubra novas faixas e ouça prévias de aproximadamente 30 segundos.</p></div>
        <button onClick={() => setShowCreate(true)} className="inline-flex w-fit items-center gap-2 rounded-md bg-[#1ed760] px-4 py-2.5 text-xs font-bold text-black transition hover:bg-[#a6e3b8]"><Plus size={15} /> Nova playlist</button>
      </section>

      <section id="catalogo">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">Deezer + biblioteca local</p>
            <h2 className="text-lg font-medium text-white">Músicas disponíveis</h2>
          </div>
          <span className="text-xs text-zinc-500">{query ? `Busca: ${query}` : 'Toque para reproduzir ou adicionar à playlist'}</span>
        </div>
        {loading ? <LoadingGrid /> : error && !normalizedLocalSongs.length ? <div className="rounded-md border border-red-900/40 bg-red-950/15 p-8 text-center"><AlertCircle className="mx-auto mb-3 text-red-400" size={20} /><p className="text-sm text-red-200">{error}</p><button onClick={() => loadRecommendations(query)} className="mt-5 inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900"><RotateCcw size={14} /> Tentar novamente</button></div> : catalogSongs.length ? <>{error && <p className="mb-4 text-center text-xs text-amber-300">{error}</p>}<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">{catalogSongs.map((song, index) => <CatalogTile key={`${song.source}-${song.id}`} song={song} queue={catalogSongs} queueIndex={index} onAdd={addTrack} />)}</div><p className="mt-4 text-center text-[11px] text-zinc-500">As faixas locais são reproduzidas do servidor; as faixas Deezer são prévias de aproximadamente 30 segundos.</p></> : <p className="rounded-md border border-zinc-800 p-10 text-center text-sm text-zinc-500">Nenhuma música encontrada.</p>}
      </section>

      <section id="playlists" className="mt-14 border-t border-zinc-800 pt-8">
        <div className="mb-4 flex items-end justify-between">
          <div><p className="mb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">Sua biblioteca</p><h2 className="text-lg font-medium text-white">Minhas playlists</h2></div>
          <span className="text-xs text-zinc-500">{library.playlists.length} coleções</span>
        </div>
        {library.playlists.length ? <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{library.playlists.map((playlist) => <div key={playlist.id} className="flex items-center gap-3 rounded-md border border-zinc-800 bg-[#181818] p-3 transition hover:border-zinc-700">
          <button onClick={() => setSelectedPlaylist(playlist.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-[#a6e3b8]/70 to-[#242424]">{playlist.cover ? <img src={playlist.cover} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-xl text-black">♫</div>}</div>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-white">{playlist.name}<small className="mt-1 block text-xs font-normal text-zinc-500">{playlist.tracks.length} faixas</small></span>
          </button>
          <button onClick={() => deletePlaylist(playlist.id)} className="rounded-md p-2 text-zinc-500 transition hover:bg-red-400/10 hover:text-red-300" aria-label={`Apagar playlist ${playlist.name}`}><Trash2 size={16} /></button>
        </div>)}</div> : <div className="rounded-md border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-500">Sua biblioteca ainda está vazia.</div>}
      </section>
      </>}

    </div>

    {showPicker && pendingTrack && <div className="fixed inset-0 z-40 grid place-items-center bg-black/75 px-5"><section className="w-full max-w-md border border-zinc-700 bg-[#181818] p-6 shadow-2xl"><div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1ed760]">Adicionar faixa</p><h2 className="mt-1 text-xl font-semibold text-white">Escolha uma playlist</h2><p className="mt-2 truncate text-sm text-zinc-400">{pendingTrack.title}</p></div><button onClick={() => { setShowPicker(false); setPendingTrack(null) }} className="text-zinc-500 hover:text-white" aria-label="Fechar"><X size={18} /></button></div><div className="space-y-2">{library.playlists.map((playlist) => <button key={playlist.id} onClick={() => choosePlaylist(playlist.id)} className="flex w-full items-center gap-3 border border-zinc-700 bg-black p-3 text-left transition hover:border-[#1ed760] hover:bg-zinc-900"><div className="h-11 w-11 shrink-0 overflow-hidden bg-zinc-900">{playlist.cover ? <img src={playlist.cover} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-zinc-500">♫</span>}</div><span className="min-w-0 flex-1 truncate text-sm text-white">{playlist.name}</span><span className="text-xs text-zinc-500">{playlist.tracks.length} faixas</span></button>)}</div><button onClick={() => { setShowPicker(false); setShowCreate(true) }} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1ed760] hover:text-[#a6e3b8]"><Plus size={16} /> Criar nova playlist</button></section></div>}

    {showCreate && <div className="fixed inset-0 z-40 grid place-items-center bg-black/75 px-5"><form onSubmit={createPlaylist} className="w-full max-w-md rounded-md border border-zinc-700 bg-[#181818] p-6 shadow-2xl"><div className="mb-6 flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1ed760]">Sua biblioteca</p><h2 className="mt-1 text-2xl font-semibold text-white">Nova playlist</h2></div><button type="button" onClick={() => setShowCreate(false)} className="text-zinc-500 hover:text-white"><X size={18} /></button></div><label className="mb-4 block text-sm text-zinc-300">Nome<input autoFocus required value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} placeholder="Nome da playlist" className="mt-2 w-full rounded-md border border-zinc-700 bg-[#101010] px-4 py-3 text-sm text-white outline-none focus:border-[#1ed760]" /></label><label className="mb-5 block text-sm text-zinc-300">Imagem da playlist<input type="file" accept="image/*" onChange={handleCover} className="mt-2 block w-full rounded-md border border-zinc-700 bg-[#101010] px-3 py-2 text-xs text-zinc-400 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-800 file:px-3 file:py-2 file:text-xs file:text-white" />{playlistCover && <img src={playlistCover} alt="Prévia da capa" className="mt-3 h-20 w-20 rounded-md object-cover" />}</label><button className="w-full rounded-md bg-[#1ed760] py-3 text-sm font-bold text-black transition hover:bg-[#a6e3b8]">Criar playlist</button></form></div>}
  </AppShell>
}
