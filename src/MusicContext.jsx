import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

const AUDIO_SRC = '/audio/wellerman.mp3'
const DEFAULT_VOLUME = 55

const MusicContext = createContext(null)

export function MusicProvider({ children }) {
  const audioRef = useRef(null)
  const [entered, setEntered] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = muted ? 0 : volume / 100
  }, [volume, muted])

  const setVolume = useCallback((next) => {
    const clean = Math.min(100, Math.max(0, Number(next) || 0))
    setVolumeState(clean)
    setMuted(clean === 0)
    const audio = audioRef.current
    if (!audio) return
    audio.volume = clean / 100
    if (clean > 0 && audio.paused && entered) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }, [entered])

  const enterWithMusic = useCallback(async () => {
    const audio = audioRef.current
    setEntered(true)
    if (!audio) return
    audio.volume = volume / 100
    audio.muted = false
    try {
      await audio.play()
      setPlaying(true)
      setMuted(false)
    } catch {
      setPlaying(false)
    }
  }, [volume])

  const toggleMute = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing && !muted && volume > 0) {
      audio.pause()
      setMuted(true)
      setPlaying(false)
      return
    }

    audio.muted = false
    audio.volume = Math.max(volume, 20) / 100
    if (volume === 0) setVolumeState(55)
    try {
      await audio.play()
      setMuted(false)
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }, [playing, muted, volume])

  const value = useMemo(
    () => ({
      entered,
      playing,
      muted,
      volume,
      setVolume,
      enterWithMusic,
      toggleMute,
    }),
    [entered, playing, muted, volume, setVolume, enterWithMusic, toggleMute],
  )

  return (
    <MusicContext.Provider value={value}>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error('useMusic must be used within MusicProvider')
  return ctx
}
