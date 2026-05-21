import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.15 + i * 0.12,
    },
  }),
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <motion.div
          className="hero__intro"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
        >
          <motion.div
            className="hero__avatar-wrap"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <img
              src="/images/profile.png"
              alt="Sneha Chakraborty"
              className="hero__avatar"
              width={56}
              height={56}
            />
          </motion.div>
          <p className="hero__greeting">{profile.greeting}</p>
        </motion.div>

        <motion.h1
          className="hero__name"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
        >
          {profile.name.split(' ').map((word, i) => (
            <span key={i} className="hero__name-word">
              {word}
              {i === 0 && <br />}
            </span>
          ))}
        </motion.h1>

        <motion.div
          className="hero__role-wrap"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={lineVariants}
        >
          <span className="hero__line" />
          <p className="hero__role">{profile.role}</p>
        </motion.div>

        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          <motion.span
            className="hero__scroll-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="hero__scroll-text">Scroll</span>
        </motion.div>
      </div>

      <motion.div
        className="hero__art"
        aria-hidden="true"
        initial={{ opacity: 0, rotate: -5 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg viewBox="0 0 200 300" className="hero__art-svg">
          <motion.path
            d="M 100 20 L 100 280 M 40 80 L 160 80 M 60 160 L 140 160 M 30 240 L 170 240"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 1 }}
          />
          <motion.circle
            cx="100"
            cy="50"
            r="25"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, delay: 1.3 }}
          />
        </svg>
      </motion.div>
    </section>
  )
}
