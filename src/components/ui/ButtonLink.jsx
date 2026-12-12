import { motion } from 'motion/react'

function ButtonLink({ href, children, variant = 'dark' }) {
  return (
    <motion.a
      className={`button button-${variant}`}
      href={href}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </motion.a>
  )
}

export default ButtonLink
