import { motion } from 'framer-motion'

const STROKE = 'rgba(255, 255, 255, 0.38)'
const STROKE_DIM = 'rgba(255, 255, 255, 0.22)'
const STROKE_FAINT = 'rgba(255, 255, 255, 0.14)'

type DecoProps = {
  size?: number
  delay?: number
}

function Star({ size = 32, delay = 0 }: DecoProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0.5, 0.85, 0.5],
        scale: 1,
        rotate: [0, 180, 360],
      }}
      transition={{
        opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay },
        rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
        scale: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
      }}
      style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.15))' }}
    >
      <line x1="12" y1="2" x2="12" y2="22" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
      <line x1="2" y1="12" x2="22" y2="12" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
      <line x1="5" y1="5" x2="19" y2="19" stroke={STROKE_DIM} strokeWidth="0.75" strokeLinecap="round" />
      <line x1="19" y1="5" x2="5" y2="19" stroke={STROKE_DIM} strokeWidth="0.75" strokeLinecap="round" />
    </motion.svg>
  )
}

function Sparkle({ size = 18, delay = 0 }: DecoProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0.4, 0.9, 0.4],
        scale: [0.85, 1.15, 0.85],
      }}
      transition={{
        duration: 2.5 + delay * 0.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{ filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.2))' }}
    >
      <circle cx="8" cy="8" r="1.5" fill="rgba(255,255,255,0.7)" />
      <line x1="8" y1="0" x2="8" y2="5" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
      <line x1="8" y1="11" x2="8" y2="16" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
      <line x1="0" y1="8" x2="5" y2="8" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
      <line x1="11" y1="8" x2="16" y2="8" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
    </motion.svg>
  )
}

function Ribbon({ width = 140, delay = 0, flip = false }: DecoProps & { width?: number; flip?: boolean }) {
  return (
    <motion.svg
      width={width}
      height={width * 0.4}
      viewBox="0 0 120 48"
      fill="none"
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.08))',
      }}
      initial={{ opacity: 0, x: flip ? 20 : -20 }}
      animate={{
        opacity: [0.35, 0.65, 0.35],
        y: [0, -10, 0],
        x: 0,
      }}
      transition={{
        opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay },
        y: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay },
        x: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
      }}
    >
      <path
        d="M 0 30 C 25 8, 55 40, 80 18 S 115 34, 120 24"
        stroke={STROKE}
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 0 38 C 28 16, 58 48, 83 26 S 112 42, 120 32"
        stroke={STROKE_DIM}
        strokeWidth="0.75"
        fill="none"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}

function RibbonLoop({ size = 72, delay = 0 }: DecoProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      animate={{ rotate: [0, 12, -12, 0], opacity: [0.35, 0.6, 0.35] }}
      transition={{
        rotate: { duration: 12, repeat: Infinity, ease: 'easeInOut', delay },
        opacity: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay },
      }}
      style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.1))' }}
    >
      <path
        d="M 40 10 C 65 10, 70 35, 40 40 C 10 45, 15 70, 40 70 C 65 70, 70 55, 55 50"
        stroke={STROKE}
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}

const stars = [
  { top: '6%', left: '5%', size: 36, delay: 0 },
  { top: '15%', right: '8%', size: 28, delay: 0.3 },
  { top: '38%', left: '3%', size: 24, delay: 0.6 },
  { top: '52%', right: '4%', size: 40, delay: 0.15 },
  { top: '70%', left: '7%', size: 26, delay: 0.9 },
  { top: '88%', right: '12%', size: 32, delay: 0.45 },
  { top: '28%', left: '90%', size: 22, delay: 0.7 },
  { top: '62%', left: '93%', size: 30, delay: 0.2 },
  { top: '45%', left: '48%', size: 20, delay: 1.1 },
]

const sparkles = [
  { top: '10%', left: '18%', size: 16, delay: 0 },
  { top: '25%', right: '20%', size: 14, delay: 0.8 },
  { top: '47%', right: '15%', size: 18, delay: 1.2 },
  { top: '58%', left: '22%', size: 16, delay: 0.5 },
  { top: '76%', right: '25%', size: 14, delay: 1.6 },
  { top: '33%', left: '12%', size: 12, delay: 0.3 },
  { top: '82%', left: '40%', size: 14, delay: 0.9 },
]

const ribbons = [
  { top: '8%', left: '30%', width: 180, delay: 0.2, flip: false },
  { top: '22%', right: '5%', width: 200, delay: 0.7, flip: true },
  { top: '44%', left: '1%', width: 170, delay: 0.4, flip: false },
  { top: '60%', right: '2%', width: 190, delay: 1, flip: true },
  { top: '78%', left: '20%', width: 160, delay: 0.55, flip: false },
  { top: '90%', right: '30%', width: 150, delay: 0.8, flip: true },
]

const ribbonLoops = [
  { top: '32%', right: '12%', size: 80, delay: 0.3 },
  { top: '72%', left: '72%', size: 64, delay: 0.8 },
  { top: '12%', left: '72%', size: 52, delay: 0.5 },
  { top: '55%', left: '55%', size: 48, delay: 1.2 },
]

export function BackgroundArt() {
  return (
    <div className="bg-art" aria-hidden="true">
      <svg className="bg-art__svg" viewBox="0 0 1200 1200" preserveAspectRatio="xMidYMid slice">
        <circle cx="900" cy="200" r="280" fill="none" stroke={STROKE_FAINT} strokeWidth="1" />
        <circle cx="150" cy="800" r="180" fill="none" stroke={STROKE_FAINT} strokeWidth="1" />
        <line x1="0" y1="400" x2="500" y2="400" stroke={STROKE_DIM} strokeWidth="1" />
        <line x1="700" y1="0" x2="700" y2="600" stroke={STROKE_FAINT} strokeWidth="1" />
        <path
          d="M 200 600 Q 600 200 1000 700"
          fill="none"
          stroke={STROKE_DIM}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M 50 150 Q 300 80 550 160 T 1050 120"
          fill="none"
          stroke={STROKE_DIM}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M 100 950 Q 400 880 700 980 T 1150 900"
          fill="none"
          stroke={STROKE_FAINT}
          strokeWidth="1"
          strokeLinecap="round"
        />
        {[
          { cx: 320, cy: 180, r: 12 },
          { cx: 980, cy: 420, r: 10 },
          { cx: 180, cy: 520, r: 14 },
          { cx: 1050, cy: 880, r: 11 },
          { cx: 600, cy: 100, r: 8 },
          { cx: 450, cy: 1050, r: 13 },
          { cx: 850, cy: 650, r: 9 },
          { cx: 100, cy: 300, r: 10 },
        ].map((s, i) => (
          <g key={i} transform={`translate(${s.cx}, ${s.cy})`} opacity="0.5">
            <line x1={-s.r} y1="0" x2={s.r} y2="0" stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
            <line x1="0" y1={-s.r} x2="0" y2={s.r} stroke={STROKE} strokeWidth="1" strokeLinecap="round" />
            <line
              x1={-s.r * 0.7}
              y1={-s.r * 0.7}
              x2={s.r * 0.7}
              y2={s.r * 0.7}
              stroke={STROKE_DIM}
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <line
              x1={s.r * 0.7}
              y1={-s.r * 0.7}
              x2={-s.r * 0.7}
              y2={s.r * 0.7}
              stroke={STROKE_DIM}
              strokeWidth="0.75"
              strokeLinecap="round"
            />
          </g>
        ))}
      </svg>

      <div className="bg-art__deco">
        {stars.map((s, i) => (
          <motion.div
            key={`star-${i}`}
            className="bg-art__item"
            style={{
              top: s.top,
              left: 'left' in s ? s.left : undefined,
              right: 'right' in s ? s.right : undefined,
            }}
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 6 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: s.delay,
            }}
          >
            <Star size={s.size} delay={s.delay} />
          </motion.div>
        ))}

        {sparkles.map((s, i) => (
          <div
            key={`sparkle-${i}`}
            className="bg-art__item"
            style={{
              top: s.top,
              left: 'left' in s ? s.left : undefined,
              right: 'right' in s ? s.right : undefined,
            }}
          >
            <Sparkle size={s.size} delay={s.delay} />
          </div>
        ))}

        {ribbons.map((r, i) => (
          <div
            key={`ribbon-${i}`}
            className="bg-art__item"
            style={{
              top: r.top,
              left: 'left' in r ? r.left : undefined,
              right: 'right' in r ? r.right : undefined,
            }}
          >
            <Ribbon width={r.width} delay={r.delay} flip={r.flip} />
          </div>
        ))}

        {ribbonLoops.map((r, i) => (
          <motion.div
            key={`loop-${i}`}
            className="bg-art__item"
            style={{
              top: r.top,
              left: 'left' in r ? r.left : undefined,
              right: 'right' in r ? r.right : undefined,
            }}
            animate={{ y: [0, 12, 0], x: [0, 8, 0] }}
            transition={{
              duration: 9 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: r.delay,
            }}
          >
            <RibbonLoop size={r.size} delay={r.delay} />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="bg-art__orb bg-art__orb--1"
        animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="bg-art__orb bg-art__orb--2"
        animate={{ x: [0, -25, 35, 0], y: [0, 30, -25, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}
