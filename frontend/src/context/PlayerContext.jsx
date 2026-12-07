import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const PlayerContext = createContext(null)

function trackKey(song) {
  if (!song) return ''
  const source = song.source || (song.preview_url ? 'deezer' : 'local')
  return `${source}:${song.id ?? song.title}`
}

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const queueRef = useRef([])
  const indexRef = useRef(-1)
  const nextRef = useRef(() => {})
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.75)
  const [error, setError] = useState('')
  const [queueIndex, setQueueIndex] = useState(-1)
  const [queueLength, setQueueLength] = useState(0)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  function setVolume(value) {
    const nextVolume = Math.max(0, Math.min(1, Number(value)))
    if (Number.isFinite(nextVolume)) setVolumeState(nextVolume)
  }

  const startTrack = useCallback(async (song, index) => {
    if (!song) return
    const audio = audioRef.current
    const source = song.audio_url || song.preview_url
    if (!audio || !source) {
      setCurrent(song)
      setPlaying(false)
      setError('Esta faixa não possui áudio disponível.')
      return
    }

    setError('')
    const sameSong = trackKey(current) === trackKey(song)
    indexRef.current = index
    setQueueIndex(index)

    try {
      if (!sameSong || audio.src !== new URL(source, window.location.href).href) {
        audio.pause()
        audio.src = source
        audio.load()
        setCurrent(song)
        setProgress(0)
        setDuration(0)
      }
      await audio.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
      setError('Não foi possível iniciar esta faixa. Tente outra música.')
    }
  }, [current])

  function playQueue(tracks, startIndex = 0) {
    const nextQueue = Array.isArray(tracks) ? [...tracks] : []
    if (!nextQueue.length) return
    const requestedIndex = Number.isInteger(Number(startIndex)) ? Number(startIndex) : 0
    const safeIndex = Math.max(0, Math.min(requestedIndex, nextQueue.length - 1))
    queueRef.current = nextQueue
    setQueueLength(nextQueue.length)
    return startTrack(nextQueue[safeIndex], safeIndex)
  }

  function play(song) {
    if (!song) return
    const existingIndex = queueRef.current.findIndex((item) => trackKey(item) === trackKey(song))
    if (existingIndex >= 0) return startTrack(queueRef.current[existingIndex], existingIndex)
    return playQueue([song], 0)
  }

  const next = useCallback(() => {
    const nextIndex = indexRef.current + 1
    if (nextIndex >= 0 && nextIndex < queueRef.current.length) {
      return startTrack(queueRef.current[nextIndex], nextIndex)
    }
    setPlaying(false)
  }, [startTrack])

  function previous() {
    const previousIndex = indexRef.current - 1
    if (previousIndex >= 0 && previousIndex < queueRef.current.length) {
      return startTrack(queueRef.current[previousIndex], previousIndex)
    }
    if (indexRef.current >= 0) {
      if (audioRef.current) audioRef.current.currentTime = 0
      setProgress(0)
      return startTrack(queueRef.current[indexRef.current], indexRef.current)
    }
  }

  useEffect(() => {
    nextRef.current = next
  }, [next])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const tick = () => setProgress(audio.currentTime || 0)
    const meta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const seeked = () => setProgress(audio.currentTime || 0)
    const ended = () => {
      if (indexRef.current + 1 < queueRef.current.length) nextRef.current()
      else setPlaying(false)
    }
    const failed = () => { setPlaying(false); setError('Esta faixa não está disponível no momento.') }
    audio.addEventListener('timeupdate', tick)
    audio.addEventListener('loadedmetadata', meta)
    audio.addEventListener('durationchange', meta)
    audio.addEventListener('seeked', seeked)
    audio.addEventListener('ended', ended)
    audio.addEventListener('error', failed)
    return () => {
      audio.removeEventListener('timeupdate', tick)
      audio.removeEventListener('loadedmetadata', meta)
      audio.removeEventListener('durationchange', meta)
      audio.removeEventListener('seeked', seeked)
      audio.removeEventListener('ended', ended)
      audio.removeEventListener('error', failed)
    }
  }, [])

  function toggle() {
    if (!current) return
    if (playing) {
      audioRef.current?.pause()
      setPlaying(false)
    } else {
      play(current)
    }
  }

  function seek(value) {
    const audio = audioRef.current
    const requestedPosition = Number(value)
    if (!audio || !Number.isFinite(requestedPosition) || !Number.isFinite(audio.duration) || audio.duration <= 0) return
    const nextPosition = Math.max(0, Math.min(requestedPosition, audio.duration))
    try {
      audio.currentTime = nextPosition
      setProgress(nextPosition)
      setError('')
    } catch {
      setError('Não foi possível buscar essa posição no áudio local.')
    }
  }

  return (
    <PlayerContext.Provider value={{ current, playing, progress, duration, volume, setVolume, error, queueIndex, queueLength, play, playQueue, next, previous, toggle, seek }}>
      <audio ref={audioRef} preload="metadata" />
      {children}
    </PlayerContext.Provider>
  )
}

export const usePlayer = () => useContext(PlayerContext)
