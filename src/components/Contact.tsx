import { motion } from 'framer-motion'
import { contact } from '../data/portfolio'
import { SocialIcon } from './SocialIcons'

export function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Contact</span>
          <h2 className="section-title">Let&apos;s connect</h2>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="contact__label">Email</span>
            <a href={`mailto:${contact.email}`} className="contact__value contact__value--large">
              {contact.email}
            </a>
          </motion.div>

          <motion.div
            className="contact__block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="contact__label">Location</span>
            <p className="contact__value">{contact.location}</p>
          </motion.div>
        </div>

        <motion.ul
          className="contact__social"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {contact.links.map((link) => (
            <motion.li
              key={link.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              <motion.a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label={link.label}
                whileHover={{ y: -4, opacity: 1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <SocialIcon
                  label={link.label as 'LinkedIn' | 'GitHub' | 'X' | 'Instagram'}
                  className="contact__social-icon"
                />
              </motion.a>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p>© {new Date().getFullYear()} Sneha Chakraborty</p>
        <p className="footer__sub">Designed & built with care</p>
      </motion.footer>
    </section>
  )
}
