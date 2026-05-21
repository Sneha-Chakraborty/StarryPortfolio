import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'

export function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Projects</span>
          <h2 className="section-title">Selected work</h2>
        </motion.div>

        <div className="projects__list">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.1,
              }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
              >
                <div className="project-card__top">
                  <span className="project-card__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="project-card__tag">{project.tag}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <motion.span
                  className="project-card__arrow"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  View on GitHub →
                </motion.span>

                <motion.div
                  className="project-card__line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{ originX: 0 }}
                />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
