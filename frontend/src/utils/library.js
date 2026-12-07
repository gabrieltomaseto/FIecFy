const KEY = 'fiecfy_library'
const initial = { favorites: [], playlists: [] }

export function readLibrary() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}')
    return {
      favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
      playlists: Array.isArray(saved.playlists) ? saved.playlists.map((playlist) => ({ ...playlist, id: String(playlist.id), cover: playlist.cover || '', tracks: Array.isArray(playlist.tracks) ? playlist.tracks : [] })) : [],
    }
  } catch { return initial }
}

export function writeLibrary(library) {
  localStorage.setItem(KEY, JSON.stringify(library))
  return library
}

function trackKey(track) { return `${track?.source || (track?.preview_url ? 'deezer' : 'local')}:${track?.id}` }

export function toggleFavorite(library, track) {
  const key = trackKey(track)
  const exists = library.favorites.some((item) => trackKey(item) === key)
  return { ...library, favorites: exists ? library.favorites.filter((item) => trackKey(item) !== key) : [...library.favorites, track] }
}

export function addToPlaylist(library, playlistId, track) {
  const id = String(playlistId)
  const key = trackKey(track)
  return { ...library, playlists: library.playlists.map((playlist) => String(playlist.id) === id && !playlist.tracks.some((item) => trackKey(item) === key) ? { ...playlist, tracks: [...playlist.tracks, { ...track, source: track.source || (track.preview_url ? 'deezer' : 'local') }] } : playlist) }
}

export function removePlaylist(library, playlistId) {
  return { ...library, playlists: library.playlists.filter((playlist) => String(playlist.id) !== String(playlistId)) }
}

export function removeTrack(library, playlistId, track) {
  const id = String(playlistId)
  const key = trackKey(track)
  return { ...library, playlists: library.playlists.map((playlist) => String(playlist.id) === id ? { ...playlist, tracks: playlist.tracks.filter((item) => trackKey(item) !== key) } : playlist) }
}
