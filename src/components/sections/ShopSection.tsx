import { Check, Minus, Plus, ShoppingBagOpen, Truck } from '@phosphor-icons/react'
import { useState } from 'react'
import productImg from '../../assets/brand/product-bag.webp'
import { Reveal } from '../Reveal'

export function ShopSection() {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  function handleAddToCart() {
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1800)
  }

  return (
    <section id="shop" className="bg-[var(--color-paper)] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal
        className="mx-auto max-w-[1200px] overflow-hidden rounded-[2.5rem] bg-white shadow-[var(--shadow-card)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative flex items-center justify-center overflow-hidden bg-[var(--color-tint-peach)] p-10 sm:p-16">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--color-sin-red) 14%, transparent), transparent 65%)',
              }}
            />
            <img
              src={productImg}
              alt="Sinners caffeinated gummies bag"
              className="relative w-full max-w-sm"
              draggable={false}
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-candy-lilac)] uppercase">
              Original Flavor Pack
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-[var(--color-ink)] sm:text-5xl">
              Sinners Gummies
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink-dim)]">
              100mg caffeine, taurine, and B12 in every pack. Sinfully delicious, deviously
              effective.
            </p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[var(--color-ink)]">$12.99</span>
              <span className="text-base text-[var(--color-ink-dim)] line-through">$15.99</span>
              <span className="rounded-full bg-[var(--color-sin-red)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-sin-red-dim)]">
                Save 19%
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex items-center self-start rounded-full border border-black/10">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="press-feedback flex h-12 w-12 items-center justify-center text-[var(--color-ink)] disabled:opacity-30"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} weight="bold" />
                </button>
                <span className="w-8 text-center text-base font-semibold text-[var(--color-ink)]" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                  aria-label="Increase quantity"
                  className="press-feedback flex h-12 w-12 items-center justify-center text-[var(--color-ink)] disabled:opacity-30"
                  disabled={quantity >= 9}
                >
                  <Plus size={16} weight="bold" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="press-feedback flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-sin-red)] px-6 py-4 text-base font-semibold text-[var(--color-cream)] shadow-[var(--shadow-glow-red)] transition-[transform,box-shadow] duration-200 ease-out hover:scale-[1.03] hover:shadow-[var(--shadow-glow-red-lg)] sm:flex-1"
              >
                {added ? (
                  <>
                    <Check size={18} weight="bold" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingBagOpen size={18} weight="bold" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              className="press-feedback mt-3 rounded-full border border-black/10 px-6 py-4 text-base font-semibold text-[var(--color-ink)] transition-colors duration-200 ease-out hover:bg-black/5"
            >
              Buy Now
            </button>

            <div className="mt-6 flex items-center gap-2 text-xs text-[var(--color-ink-dim)]">
              <Truck size={16} />
              <span>Free shipping on orders over $25. Ships within 24 hours.</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
