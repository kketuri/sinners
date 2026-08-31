import { useScroll } from 'motion/react'
import { useRef } from 'react'
import { LazyGummyStage } from '../three/LazyGummyStage'
import { BenefitsBeat } from './BenefitsBeat'
import { HeroBeat } from './HeroBeat'
import { IngredientsBeat } from './IngredientsBeat'

const STAGE_COLORS: [string, string, string] = ['#ec6a55', '#f0a94e', '#8ec1e0']

export function ProductStory() {
  const storyRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="top" ref={storyRef} className="relative">
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2">
        <div>
          <HeroBeat progress={scrollYProgress} />
          <IngredientsBeat />
          <BenefitsBeat />
        </div>

        <div className="relative hidden lg:block">
          <div className="sticky top-0 flex h-dvh items-center justify-center">
            <LazyGummyStage
              progress={scrollYProgress}
              className="h-[65vh] w-full max-w-xl"
              colors={STAGE_COLORS}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
