import { useMemo, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { FaTelegramPlane } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { HiOutlineCommandLine } from 'react-icons/hi2'
import Navbar from './Navbar.jsx'
import GlowCursor from './components/GlowCursor.jsx'
import ElectricBorder from './components/ElectricBorder.jsx'
import IntroModal from './components/IntroModal.jsx'
import LightRays from './components/LightRays.jsx'
import WakeSlider from './components/WakeSlider.jsx'
import { useMusic } from './MusicContext.jsx'
import { LINKS } from './links.js'
import './App.css'

const ELECTRIC = {
  color: '#00e5ff',
  glowColor: '#4eb8ff',
  theme: 'dark',
  speed: 1.05,
  chaos: 0.42,
  spread: 0.7,
  thickness: 1.45,
  strands: 3,
  glow: 0.9,
  intensity: 0.95,
  arcs: 1.2,
  flicker: 0.45,
  interactive: true,
  cursorRadius: 110,
}

function makeBubbles(count) {
  return Array.from({ length: count }, (_, i) => {
    const size = 4 + ((i * 17) % 18)
    const left = (i * 37 + 11) % 100
    const duration = 10 + ((i * 13) % 16)
    const delay = -((i * 1.7) % 18)
    const drift = 12 + ((i * 7) % 28)
    const layer = i % 3
    return { id: i, size, left, duration, delay, drift, layer }
  })
}

const CONTRACT = LINKS.contract

const STEPS = [
  {
    step: '01',
    title: 'Enter Deep Liquidity',
    text: 'Open Deep Liquidity and descend into the $WHALE gate.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M12 52V18l20-10 20 10v34"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22 52V28c0-4 4.5-7 10-7s10 3 10 7v24"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M32 8v10M26 22h12"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="34" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Bind Your Wallet',
    text: 'Securely connect your Solana vault to the deep.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M14 24h36c3 0 5 2 5 5v22c0 3-2 5-5 5H14c-3 0-5-2-5-5V29c0-3 2-5 5-5Z"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M18 24v-4c0-7 6-12 14-12s14 5 14 12v4"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <circle cx="44" cy="40" r="3" fill="currentColor" />
        <path
          d="M20 40h12"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Summon $WHALE',
    text: 'Swap into $WHALE and awaken your share of the deep.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M10 28c8-10 18-14 22-14 8 0 12 6 12 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M54 36c-8 10-18 14-22 14-8 0-12-6-12-6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M38 16l6 4-2 7M26 48l-6-4 2-7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M32 29v6M29 32h6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Rule the Depths',
    text: 'Hold strong with the kingdom and ride the tide.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M18 22 32 12l14 10v8c0 10-6 18-14 22-8-4-14-12-14-22v-8Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="m26 34 5 5 9-10"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 54c4-3 8-4 12-4s8 1 12 4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

const FEATURES = [
  {
    label: 'Strong Community',
    text: 'A kingdom of holders, united beneath the waves.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M32 8 38 22h16l-13 10 5 16-14-9-14 9 5-16L14 22h16L32 8Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'LP Burned',
    text: 'Liquidity sealed forever in the abyss.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M32 54c10 0 18-7 18-17 0-9-6-15-12-21-2 4-3 8-6 11-3-5-6-7-8-12-6 6-10 13-10 22 0 10 8 17 18 17Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Deep Vision',
    text: 'Built for conviction, not short tides.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M8 34c8-10 16-14 24-14s16 4 24 14"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M8 40c8-8 16-11 24-11s16 3 24 11"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="34" r="5" stroke="currentColor" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    label: 'Long-Term Growth',
    text: 'Rise with the ancient whale over time.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M14 40c6-8 12-12 18-12s12 4 18 12"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M20 28 32 12l12 16"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 12v28"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

const FAQS = [
  {
    q: 'What is Deep Whale?',
    a: 'Deep Whale ($WHALE) is a Solana community token inspired by the ancient king of the depths — built for holders who prefer conviction over noise.',
  },
  {
    q: 'Where can I buy $WHALE?',
    a: '$WHALE is live on Deep Liquidity. Connect your Solana wallet, buy $WHALE, then hold as the journey unfolds.',
  },
  {
    q: 'Is liquidity burned?',
    a: 'Yes. LP is burned — locked beneath the surface so the community can dive with confidence.',
  },
]

function App() {
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const bubbles = useMemo(() => makeBubbles(42), [])
  const { volume, setVolume } = useMusic()
  const { scrollYProgress } = useScroll()
  const depthOpacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.08, 0.28, 0.48, 0.62])
  const rayOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.9, 0.35, 0.08])

  async function copyContract() {
    try {
      await navigator.clipboard.writeText(CONTRACT)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page">
      <IntroModal />

      <GlowCursor
        className="glow-cursor--page"
        color="#00e5ff"
        secondaryColor="#4eb8ff"
        theme="dark"
        intensity={1.45}
        trailWidth={3.2}
        linger={1.55}
        glow={1.35}
        hotspot={0.9}
        followSpeed={0.62}
        quality="high"
      />

      <div className="page__bg" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 980px)"
            srcSet="/images/ocean-bg-mobile.jpg"
          />
          <img
            src="/images/ocean-bg.jpg"
            alt=""
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <div className="page__bg-veil" />
      </div>

      <motion.div
        className="page__rays"
        aria-hidden="true"
        style={{ opacity: rayOpacity }}
      />

      <motion.div
        className="page__depth"
        aria-hidden="true"
        style={{ opacity: depthOpacity }}
      />

      <div className="page__bubbles" aria-hidden="true">
        {bubbles.map((bubble) => (
          <span
            key={bubble.id}
            className={`page__bubble page__bubble--${bubble.layer}`}
            style={{
              '--size': `${bubble.size}px`,
              '--left': `${bubble.left}%`,
              '--dur': `${bubble.duration}s`,
              '--delay': `${bubble.delay}s`,
              '--drift': `${bubble.drift}px`,
            }}
          />
        ))}
      </div>

      <Navbar />

      <main>
        <section className="hero" id="home">
          <div className="hero__scene" aria-hidden="true">
            <picture>
              <source
                media="(max-width: 980px)"
                srcSet="/images/hero-bg-mobile.jpg"
              />
              <img src="/images/hero-bg.jpg" alt="" decoding="async" />
            </picture>
            <div className="hero__scene-veil" />
            <LightRays
              className="light-rays--hero"
              raysOrigin="top-center"
              raysColor="#00e5ff"
              raysSpeed={0.85}
              lightSpread={0.72}
              rayLength={2.4}
              rayDensity={0.95}
              raySharpness={0.42}
              glow={0.75}
              haze={0.32}
              atmosphere={1.1}
              intensity={1.15}
              fadeDistance={1.15}
              saturation={1.2}
              followMouse
              mouseInfluence={0.12}
              cursorShadow
              noiseAmount={0.04}
              distortion={0.18}
              opacity={0.9}
            />
            <div className="hero__scene-fade" />
          </div>

          <div className="hero__copy">
            <h1>
              <span className="hero__title-deep">DEEP</span>
              <span className="hero__title-whale">WHALE</span>
            </h1>
            <p className="hero__token">
              <span className="hero__token-line" aria-hidden="true" />
              <span className="hero__token-text">$WHALE</span>
              <span className="hero__token-line" aria-hidden="true" />
            </p>
            <p className="hero__tag">GO DEEPER. TOGETHER.</p>
            <div className="hero__actions">
              <a
                className="btn-buy"
                href={LINKS.buy}
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn-buy__shine" aria-hidden="true" />
                <span className="btn-buy__label">Buy Now</span>
                <span className="btn-buy__arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                className="btn-trade"
                href={LINKS.tradeBot}
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn-trade__glow" aria-hidden="true" />
                <HiOutlineCommandLine aria-hidden="true" />
                <span>Trade Bot</span>
              </a>
            </div>
            <div className="hero__socials">
              <a
                href={LINKS.telegram}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <FaTelegramPlane aria-hidden="true" />
              </a>
              <a
                href={LINKS.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <FaXTwitter aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero__art">
            <div className="hero__glow" aria-hidden="true" />
            <div className="hero__glow hero__glow--core" aria-hidden="true" />
            <div className="hero__mascot-wrap">
              <img
                className="hero__mascot"
                src="/images/whale-hero.png"
                alt="Deep Whale warrior king"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </section>

        <section className="contract" id="contract" aria-label="Contract address">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <ElectricBorder
              className="contract__panel"
              borderRadius={20}
              {...ELECTRIC}
              chaos={0.35}
              intensity={0.85}
              glow={0.75}
            >
              <p className="contract__label">Contract Address</p>
              <div className="contract__box">
                <code>{CONTRACT}</code>
                <button type="button" onClick={copyContract} aria-label="Copy contract">
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="contract__meta">
                <div className="contract__badge contract__badge--live">
                  <span className="contract__dot" aria-hidden="true" />
                  <span>LAUNCHED</span>
                </div>
                <div className="contract__badge">
                  <ShieldIcon />
                  <span>LP BURNED</span>
                </div>
                <div className="contract__badge">
                  <span className="contract__dot" aria-hidden="true" />
                  <span>SOLANA</span>
                </div>
              </div>
              <a
                className="contract__buy"
                href={LINKS.buy}
                target="_blank"
                rel="noreferrer"
              >
                Buy on Deep Liquidity
              </a>
            </ElectricBorder>
          </motion.div>
        </section>

        <section className="howto" id="how-to-buy">
          <motion.div
            className="howto__head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55 }}
          >
            <p className="howto__eyebrow">The Descent</p>
            <h2>HOW TO BUY</h2>
            <p className="howto__sub">Four rites to join the Deep Whale kingdom.</p>
          </motion.div>

          <div className="howto__journey">
            <div className="howto__path" aria-hidden="true">
              <span className="howto__path-line" />
              <span className="howto__path-glow" />
            </div>

            <ol className="howto__steps">
              {STEPS.map((step, index) => (
                <motion.li
                  key={step.title}
                  className="howto__step"
                  initial={{ opacity: 0, y: 40, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -10 }}
                >
                  <div className="howto__card">
                    <div className="howto__orb">
                      <span className="howto__orb-aura" aria-hidden="true" />
                      <span className="howto__orb-core">{step.icon}</span>
                      <span className="howto__orb-num">{step.step}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p className="howto__step-text">{step.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lore" id="lore">
          <motion.div
            className="lore__panel"
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="lore__eyebrow">From the depths</p>
            <h2>Lore</h2>
            <blockquote>
              While everyone chased the moon, the king of the depths remained
              undiscovered. Now, as Solana goes deep, the ancient whale awakens.
            </blockquote>
            <p className="lore__sig">— Deep Whale Chronicles</p>
          </motion.div>
        </section>

        <section className="features" aria-label="Features">
          <motion.div
            className="features__head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="features__eyebrow">Pillars of the Deep</p>
            <h2>WHY $WHALE</h2>
          </motion.div>
          <div className="features__grid">
            {FEATURES.map((feature, index) => (
              <motion.div
                className="features__item"
                key={feature.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="features__orb">
                  <span className="features__aura" aria-hidden="true" />
                  {feature.icon}
                </div>
                <h3>{feature.label}</h3>
                <p>{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <motion.div
            className="faq__head"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="faq__eyebrow">Signals from Below</p>
            <h2>FAQ</h2>
          </motion.div>
          <div className="faq__list">
            {FAQS.map((item, index) => {
              const open = openFaq === index
              return (
                <motion.div
                  className={`faq__item ${open ? 'is-open' : ''}`}
                  key={item.q}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <button
                    type="button"
                    className="faq__q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    {item.q}
                    <span aria-hidden="true">{open ? '−' : '+'}</span>
                  </button>
                  {open && <p className="faq__a">{item.a}</p>}
                </motion.div>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <a className="footer__brand" href="#home">
            <WaveIcon />
            Deep Whale
          </a>
          <p>Dive Deeper. Hold Stronger. $WHALE</p>
          <div className="footer__socials">
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <FaTelegramPlane aria-hidden="true" />
            </a>
            <a
              href={LINKS.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
            >
              <FaXTwitter aria-hidden="true" />
            </a>
            <a
              href={LINKS.tradeBot}
              target="_blank"
              rel="noreferrer"
              aria-label="Deep Terminal Bot"
            >
              <HiOutlineCommandLine aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer__volume">
          <div className="footer__volume-head">
            <span>Depth Sound</span>
            <span>{volume}%</span>
          </div>
          <WakeSlider
            className="footer__wake"
            value={volume}
            onChange={setVolume}
            min={0}
            max={100}
            step={1}
            bars={36}
            height={48}
            restHeight={10}
            gap={3}
            fillColor="#00e5ff"
            trackColor="rgba(0, 60, 95, 0.55)"
            crestColor="#b8f7ff"
            sensitivity={1.15}
            reach={7}
            skew={0.55}
            glide={0.28}
            smoothing={90}
            showValue={false}
            ariaLabel="Music volume"
          />
        </div>
      </footer>
    </div>
  )
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M6 16H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5 12 5 5L20 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WaveIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 14c2.5-3 5-4.5 7.5-4.5S14.5 11 17 14c1.2-1.4 2.6-2.2 4.2-2.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M2 18c2.5-3 5-4.5 7.5-4.5S14.5 15 17 18c1.2-1.4 2.6-2.2 4.2-2.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default App
