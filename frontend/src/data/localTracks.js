const apiBase = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, '')

export const localTracks = [
  {
    id: 'fallback-here-to-stay',
    source: 'local',
    title: 'Here to Stay',
    artist: { name: 'Korn' },
    album: { title: 'Untouchables' },
    duration_seconds: 276,
    duration_formatted: '04:36',
    audio_url: `${apiBase}/audio/here-to-stay.mp3`,
  },
  {
    id: 'fallback-scourge-of-iron',
    source: 'local',
    title: 'Scourge of Iron',
    artist: { name: 'Cannibal Corpse' },
    album: { title: 'Torture' },
    duration_seconds: 205,
    duration_formatted: '03:25',
    audio_url: `${apiBase}/audio/scourge-of-iron.mp3`,
  },
  {
    id: 'fallback-man-in-the-box',
    source: 'local',
    title: 'Man in the Box',
    artist: { name: 'Alice in Chains' },
    album: { title: 'Facelift' },
    duration_seconds: 286,
    duration_formatted: '04:46',
    audio_url: `${apiBase}/audio/man-in-the-box.mp3`,
  },
]
