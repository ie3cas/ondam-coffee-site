import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { heroSlides } from '../../data/siteContent.js'
import HeroSlide from './HeroSlide.jsx'

function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-label="온담커피 메인 소개">
      <Swiper
        className="hero-carousel"
        modules={[A11y, Keyboard, Navigation, Pagination]}
        slidesPerView={1}
        loop
        keyboard={{ enabled: true, onlyInViewport: true }}
        navigation
        pagination={{ clickable: true }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.eyebrow}>
            <HeroSlide slide={slide} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default HeroSection
