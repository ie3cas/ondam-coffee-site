import { motion } from 'motion/react'
import ButtonLink from '../ui/ButtonLink.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'

function HeroSlide({ slide, index }) {
  return (
    <article className="hero-slide">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <Eyebrow>{slide.eyebrow}</Eyebrow>
        <h1>
          {slide.title}
          <br />
          <em>{slide.highlight}</em>
        </h1>
        <p className="hero-description">
          {slide.description[0]}
          <br />
          {slide.description[1]}
        </p>
        <div className="hero-actions">
          <ButtonLink href={slide.primaryHref}>{slide.primaryLabel}</ButtonLink>
          <a className="text-link" href={slide.secondaryHref}>
            {slide.secondaryLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span>{slide.note}</span>
        </div>
      </motion.div>
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 1.035 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={slide.image}
          alt={slide.imageAlt}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
        />
        <div className="image-caption">
          <span>{slide.caption}</span>
          <span>{String(index + 1).padStart(2, '0')} — 04</span>
        </div>
        <motion.div
          className="round-stamp"
          aria-label="좋은 커피, 좋은 하루"
          initial={{ opacity: 0, scale: 0.6, rotate: 8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.3 }}
        >
          <span>GOOD COFFEE</span>
          <strong>온담</strong>
          <span>GOOD DAYS</span>
        </motion.div>
      </motion.div>
    </article>
  )
}

export default HeroSlide
