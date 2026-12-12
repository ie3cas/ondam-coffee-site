import { motion } from 'motion/react'
import BrandLogo from '../ui/BrandLogo.jsx'

function SiteHeader() {
  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <BrandLogo />
      <nav className="main-nav" aria-label="주요 메뉴">
        <a href="#story">브랜드</a>
        <a href="#menu">메뉴</a>
        <a href="#franchise">창업 안내</a>
      </nav>
      <a className="header-cta" href="#contact">
        가맹 문의 <span aria-hidden="true">↗</span>
      </a>
    </motion.header>
  )
}

export default SiteHeader
