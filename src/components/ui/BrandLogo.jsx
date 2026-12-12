import { motion } from 'motion/react'

function BrandLogo({ footer = false }) {
  return (
    <motion.a
      className={`wordmark${footer ? ' footer-wordmark' : ''}`}
      href="#home"
      aria-label={footer ? undefined : '온담커피 홈'}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
    >
      <span className="wordmark-mark" aria-hidden="true">
        o
      </span>
      <span>
        <strong>ONDAM</strong>
        <small>COFFEE HOUSE</small>
      </span>
    </motion.a>
  )
}

export default BrandLogo
