import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6'
import { useMusic } from '../MusicContext.jsx'
import './IntroModal.css'

export default function IntroModal() {
  const { entered, playing, muted, enterWithMusic, toggleMute } = useMusic()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!entered) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
    document.body.style.overflow = ''
    return undefined
  }, [entered])

  if (!mounted) return null

  return createPortal(
    <>
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="intro"
            role="dialog"
            aria-modal="true"
            aria-labelledby="intro-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
          >
            <div className="intro__veil" aria-hidden="true" />
            <div className="intro__bubbles" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} style={{ '--i': i }} />
              ))}
            </div>

            <motion.div
              className="intro__card"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="intro__eyebrow">Deep Whale</p>
              <h2 id="intro-title">Ready to descend?</h2>
              <p className="intro__tagline">
                The depths are calling. Say yes, and we dive together.
              </p>

              <div className="intro__actions">
                <button
                  type="button"
                  className="intro__yes"
                  onClick={enterWithMusic}
                >
                  Yes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <button
          type="button"
          className={`music-toggle ${playing && !muted ? 'is-on' : ''}`}
          onClick={toggleMute}
          aria-label={playing && !muted ? 'Mute music' : 'Play music'}
        >
          {playing && !muted ? (
            <FaVolumeHigh aria-hidden="true" />
          ) : (
            <FaVolumeXmark aria-hidden="true" />
          )}
        </button>
      )}
    </>,
    document.body,
  )
}
