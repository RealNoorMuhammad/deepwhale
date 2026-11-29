import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'motion/react'
import { FaTelegramPlane } from 'react-icons/fa'
import { LINKS } from './links.js'

const NAV = [
  { label: 'Home', href: '#home', id: 'home', num: '01' },
  { label: 'How to Buy', href: '#how-to-buy', id: 'how-to-buy', num: '02' },
  { label: 'Lore', href: '#lore', id: 'lore', num: '03' },
  { label: 'FAQ', href: '#faq', id: 'faq', num: '04' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 24)
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function goTo(href, id) {
    setActive(id)
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const mobileDock =
    mounted &&
    createPortal(
      <>
        <motion.button
          className={`nav__toggle ${menuOpen ? 'is-active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          whileTap={{ scale: 0.92 }}
        >
          <span className="nav__toggle-ring" aria-hidden="true" />
          <span className="nav__toggle-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </motion.button>

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.button
                type="button"
                className="nav__scrim"
                aria-label="Close menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setMenuOpen(false)}
              />

              <motion.nav
                className="nav__mobile"
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '110%' }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="nav__mobile-handle" aria-hidden="true" />
                <div className="nav__mobile-shine" aria-hidden="true" />
                <div className="nav__mobile-glow" aria-hidden="true" />
                <div className="nav__mobile-bubbles" aria-hidden="true">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} style={{ '--i': i }} />
                  ))}
                </div>

                <div className="nav__mobile-head">
                  <p className="nav__mobile-eyebrow">Deep Whale</p>
                  <h3>Navigate the depths</h3>
                </div>

                <motion.div
                  className="nav__mobile-list"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: {
                      transition: { staggerChildren: 0.07, delayChildren: 0.12 },
                    },
                  }}
                >
                  {NAV.map((item) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className={active === item.id ? 'is-active' : ''}
                      onClick={(e) => {
                        e.preventDefault()
                        goTo(item.href, item.id)
                      }}
                      variants={{
                        hidden: { opacity: 0, y: 18 },
                        show: { opacity: 1, y: 0 },
                      }}
                      whileTap={{ scale: 0.985 }}
                    >
                      <span className="nav__mobile-num">{item.num}</span>
                      <span className="nav__mobile-label">{item.label}</span>
                      <span className="nav__mobile-arrow" aria-hidden="true">
                        →
                      </span>
                      {active === item.id && (
                        <motion.span
                          className="nav__mobile-active"
                          layoutId="mobile-active"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </motion.a>
                  ))}
                </motion.div>

                <motion.a
                  className="nav__cta nav__cta--mobile"
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FaTelegramPlane aria-hidden="true" />
                  Join Community
                </motion.a>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </>,
      document.body,
    )

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner">
          <motion.nav
            className="nav__links"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.07, delayChildren: 0.25 },
              },
            }}
          >
            {NAV.map((item) => {
              const isActive = active === item.id
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className={`nav__link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goTo(item.href, item.id)
                  }}
                  variants={{
                    hidden: { opacity: 0, y: -10 },
                    show: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -1 }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      className="nav__underline"
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </motion.a>
              )
            })}
          </motion.nav>

          <motion.a
            className="nav__cta"
            href={LINKS.telegram}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            whileHover={{
              scale: 1.04,
              boxShadow: '0 0 28px rgba(0, 229, 255, 0.45)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            <FaTelegramPlane aria-hidden="true" />
            Join Community
          </motion.a>
        </div>
      </motion.header>

      {mobileDock}
    </>
  )
}
