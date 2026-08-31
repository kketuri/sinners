import { useScroll } from 'motion/react'
import { useRef } from 'react'
import sceneUrl from '../../assets/brand/scene-vending-heist.svg'
import { LazyGummyStage } from '../three/LazyGummyStage'
import { BenefitsBeat } from './BenefitsBeat'
import { HeroBeat } from './HeroBeat'
import { IngredientsBeat } from './IngredientsBeat'

const STAGE_COLORS: [string, string, string] = ['#ec6a55', '#f0a94e', '#6fa9cf']

export function ProductStory() {
  const storyRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="top" ref={storyRef} className="relative">
      <div className="absolute inset-x-0 top-0 h-dvh overflow-hidden">
        <img
          src={sceneUrl}
          alt=""
          className="h-full w-full object-cover object-[58%_42%] lg:scale-110 lg:object-[82%_42%]"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-ink)] from-10% via-[var(--color-ink)]/60 via-45% to-[var(--color-ink)]/15" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-40% via-[var(--color-paper)]/70 to-[var(--color-paper)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] lg:grid-cols-2">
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
