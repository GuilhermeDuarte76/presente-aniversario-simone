import Hero from './components/Hero'
import FamilyCarousel from './components/FamilyCarousel'
import JoseSection from './components/JoseSection'
import Closing from './components/Closing'

export default function App() {
  return (
    <main className="relative overflow-x-hidden">
      <Hero />
      <FamilyCarousel />
      <JoseSection />
      <Closing />
    </main>
  )
}
