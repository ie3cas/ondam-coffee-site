import { A11y, Keyboard, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { menuItems } from '../../data/siteContent.js'
import MenuCard from '../menu/MenuCard.jsx'
import SectionKicker from '../ui/SectionKicker.jsx'

function MenuSection() {
  return (
    <section className="menu-section section-wrap" id="menu">
      <div className="section-heading">
        <div>
          <SectionKicker number="02" label="FROM OUR BAR" />
          <h2>
            오늘의 기분을 닮은
            <br />
            <em>온담의 한 잔</em>
          </h2>
        </div>
        <p>
          매일 편안하게 찾을 수 있는 커피부터
          <br />
          온담에서만 만나는 시그니처까지.
        </p>
      </div>
      <Swiper
        className="menu-carousel"
        aria-label="온담 메뉴"
        modules={[A11y, Keyboard, Pagination]}
        slidesPerView={1.12}
        spaceBetween={18}
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ clickable: true }}
        breakpoints={{
          680: { slidesPerView: 2.1, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 23 },
        }}
      >
        {menuItems.map((item, index) => (
          <SwiperSlide key={item.name}>
            <MenuCard item={item} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
      <p className="menu-footnote">
        * 메뉴는 매장 및 시즌에 따라 달라질 수 있습니다.
      </p>
    </section>
  )
}

export default MenuSection
