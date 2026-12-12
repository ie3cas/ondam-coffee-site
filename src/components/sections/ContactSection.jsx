import { motion } from 'motion/react'
import ButtonLink from '../ui/ButtonLink.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'

function ContactSection() {
  return (
    <motion.section
      className="contact-section"
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Eyebrow>YOUR NEXT CHAPTER</Eyebrow>
      <h2>
        다음 이야기를
        <br />
        <em>온담과 시작해 볼까요?</em>
      </h2>
      <p className="contact-description">
        우리 동네에 어울리는 카페를 함께 고민해요.
        <br />
        부담 없이 창업 안내부터 살펴보세요.
      </p>
      <ButtonLink href="#franchise">창업 안내 다시 보기</ButtonLink>
      <motion.span
        className="contact-decoration"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        ONDAM
      </motion.span>
    </motion.section>
  )
}

export default ContactSection
