import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { BrandWorld } from './components/sections/BrandWorld'
import { CTA } from './components/sections/CTA'
import { Flavors } from './components/sections/Flavors'
import { ProductStory } from './components/sections/ProductStory'
import { Testimonials } from './components/sections/Testimonials'

function App() {
  return (
    <div className="min-h-dvh bg-[var(--color-paper)]">
      <Nav />
      <main>
        <ProductStory />
        <BrandWorld />
        <Flavors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
