import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/portfolio'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">About</span>
          <h2 className="section-title">Crafting systems<br />with intention</h2>
        </motion.div>

        <div className="about__grid">
          <motion.p
            className="about__bio"
            style={{ y }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            {profile.bio}
          </motion.p>

          <motion.div
            className="about__meta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="about__stat">
              <span className="about__stat-label">Focus</span>
              <span className="about__stat-value">Backend · Web</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-label">Stack</span>
              <span className="about__stat-value">Java · React</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-label">Approach</span>
              <span className="about__stat-value">Scalable · Elegant</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about__divider"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </section>
  )
}
