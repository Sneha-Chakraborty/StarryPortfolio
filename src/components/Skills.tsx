import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

export function Skills() {
  const doubled = [...skills, ...skills]

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <motion.div
          className="section-header section-header--center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Skills</span>
          <h2 className="section-title">Technologies</h2>
        </motion.div>
      </div>

      <div className="skills__marquee-wrap">
        <motion.div
          className="skills__marquee"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: { repeat: Infinity, repeatType: 'loop', duration: 40, ease: 'linear' },
          }}
        >
          {doubled.map((skill, i) => (
            <span key={`${skill}-${i}`} className="skills__pill">
              {skill}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container">
        <motion.ul
          className="skills__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.03 } },
          }}
        >
          {skills.map((skill) => (
            <motion.li
              key={skill}
              className="skills__item"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ color: 'rgba(245,245,245,1)' }}
            >
              {skill}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
