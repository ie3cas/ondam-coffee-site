import { motion } from 'motion/react'
import BrandLogo from '../ui/BrandLogo.jsx'

function SiteFooter() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <BrandLogo footer />
      <p>좋은 커피, 좋은 하루. 온담커피</p>
      <a href="#home">BACK TO TOP ↑</a>
      <small>© ONDAM COFFEE HOUSE. BRAND CONCEPT PAGE.</small>
    </motion.footer>
  )
}

export default SiteFooter
