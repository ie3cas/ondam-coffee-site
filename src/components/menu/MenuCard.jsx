import { motion } from 'motion/react'

function MenuCard({ item, index }) {
  return (
    <motion.article
      className="menu-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6 }}
      transition={{
        opacity: { duration: 0.55, delay: index * 0.1 },
        y: { duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="menu-photo">
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
        <span className="menu-label">{item.label}</span>
        <span className="menu-index">0{index + 1}</span>
      </div>
      <div className="menu-card-copy">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <span className="menu-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </motion.article>
  )
}

export default MenuCard
