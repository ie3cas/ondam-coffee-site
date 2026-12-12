import { motion } from 'motion/react'
import { openingSteps } from '../../data/siteContent.js'
import SectionKicker from '../ui/SectionKicker.jsx'

function StepsSection() {
  return (
    <motion.section
      className="steps-section section-wrap"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionKicker number="04" label="YOUR OPENING JOURNEY" />
      <div className="steps-heading">
        <h2>
          차근차근, 함께 여는
          <br />
          <em>우리의 첫 번째 매장</em>
        </h2>
        <p>상담부터 오픈까지, 온담의 파트너가 함께합니다.</p>
      </div>
      <ol className="steps-list">
        {openingSteps.map((step, index) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span>STEP 0{index + 1}</span>
            <strong>{step}</strong>
            <span className="step-arrow" aria-hidden="true">
              ↗
            </span>
          </motion.li>
        ))}
      </ol>
    </motion.section>
  )
}

export default StepsSection
