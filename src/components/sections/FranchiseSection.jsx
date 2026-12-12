import { motion } from 'motion/react'
import { benefits } from '../../data/siteContent.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import SectionKicker from '../ui/SectionKicker.jsx'

function FranchiseSection() {
  return (
    <motion.section
      className="franchise-section"
      id="franchise"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
    >
      <div className="franchise-photo">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1300&q=85"
          alt="자연스러운 나무 소재로 꾸민 카페 공간"
          loading="lazy"
        />
        <span className="photo-tag">A PLACE TO CALL YOURS</span>
      </div>
      <div className="franchise-copy">
        <SectionKicker number="03" label="START WITH ONDAM" light />
        <h2>
          좋은 가게의 시작,
          <br />
          <em>온담과 함께</em>
        </h2>
        <p>
          처음이라 막막한 순간부터 문을 여는 날까지.
          <br />
          온담이 차근차근 곁에서 함께하겠습니다.
        </p>
        <ul className="benefit-list">
          {benefits.map((benefit) => (
            <motion.li
              key={benefit.number}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: Number(benefit.number) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="benefit-number">{benefit.number}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
              <span className="benefit-plus" aria-hidden="true">
                +
              </span>
            </motion.li>
          ))}
        </ul>
        <ButtonLink href="#contact" variant="light">
          창업 상담 시작하기
        </ButtonLink>
      </div>
    </motion.section>
  )
}

export default FranchiseSection
