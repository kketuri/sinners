import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { CTA } from './components/sections/CTA'
import { Flavors } from './components/sections/Flavors'
import { ProductStory } from './components/sections/ProductStory'
import { ShopSection } from './components/sections/ShopSection'
import { Testimonials } from './components/sections/Testimonials'

function App() {
  return (
    <div className="min-h-dvh bg-[var(--color-paper)]">
      <Nav />
      <main>
        <ProductStory />
        <ShopSection />
        <Flavors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
