import { motion } from 'motion/react'
import SectionKicker from '../ui/SectionKicker.jsx'

function StorySection() {
  return (
    <motion.section
      className="story-section section-wrap"
      id="story"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <SectionKicker number="01" label="OUR LITTLE PROMISE" />
      <div className="story-content">
        <h2>
          커피 한 잔이 건네는
          <br />
          <em>작은 다정함</em>을 믿어요.
        </h2>
        <div className="story-aside">
          <p>
            온담은 좋은 커피를 넘어, 머무는 시간이 편안한 공간을 만듭니다.
            한 잔을 준비하는 마음부터 동네와 나누는 인사까지, 매일의 작은
            경험을 정성스럽게 채웁니다.
          </p>
          <a className="underlined-link" href="#franchise">
            온담의 창업 철학 보기 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <motion.div
        className="story-image"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=85"
          alt="따뜻한 분위기의 카페 내부"
          loading="lazy"
        />
        <span>THE COMFORT OF A SLOW MOMENT</span>
      </motion.div>
    </motion.section>
  )
}

export default StorySection
