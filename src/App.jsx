import { MotionConfig } from 'motion/react'
import './App.css'
import ContactSection from './components/sections/ContactSection.jsx'
import FranchiseSection from './components/sections/FranchiseSection.jsx'
import HeroSection from './components/sections/HeroSection.jsx'
import MenuSection from './components/sections/MenuSection.jsx'
import StepsSection from './components/sections/StepsSection.jsx'
import StorySection from './components/sections/StorySection.jsx'
import SiteFooter from './components/layout/SiteFooter.jsx'
import SiteHeader from './components/layout/SiteHeader.jsx'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <SiteHeader />
        <main>
          <HeroSection />
          <StorySection />
          <MenuSection />
          <FranchiseSection />
          <StepsSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}

export default App
