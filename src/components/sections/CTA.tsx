import { ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { Mascot } from '../brand/Mascot'
import { Reveal } from '../Reveal'
import { CandyCoin, Sparkle, WrappedCandy } from '../brand/CandyBits'

export function CTA() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a real email, no tricks.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section id="cta" className="bg-[var(--color-paper)] px-5 py-20 sm:px-8 sm:py-28">
      <Reveal
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] px-6 py-16 text-center shadow-[var(--shadow-card)] sm:px-12 sm:py-20"
        style={{ background: 'linear-gradient(155deg, var(--color-sin-red), var(--color-sin-red-dim))' }}
      >
        <WrappedCandy className="pointer-events-none absolute left-10 top-12 hidden h-7 w-14 -rotate-12 opacity-30 sm:block" fill="var(--color-cream)" />
        <CandyCoin className="pointer-events-none absolute right-12 bottom-16 h-8 w-8 opacity-30" fill="var(--color-cream)" />
        <Sparkle className="pointer-events-none absolute right-16 top-16 h-5 w-5 opacity-40" fill="var(--color-cream)" />

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
          <Mascot className="h-11 w-11" />
        </div>

        <h2 className="mx-auto mt-6 max-w-lg font-display text-4xl font-extrabold leading-tight text-[var(--color-ink)] sm:text-5xl">
          Give in already.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-[var(--color-ink)]/80">
          Get 15% off your first pack and first word on new flavors.
        </p>

        {submitted ? (
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full border border-[var(--color-ink)]/20 bg-[var(--color-cream)]/70 px-6 py-4 text-[var(--color-ink)]">
            <CheckCircle size={20} weight="fill" className="text-[var(--color-ink)]" />
            <span className="text-sm font-medium">You&apos;re in. Check your inbox for the code.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-8 max-w-md text-left">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'email-error' : undefined}
                className="w-full rounded-full border border-[var(--color-ink)]/20 bg-[var(--color-cream)]/70 px-5 py-4 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/50 outline-none transition-colors duration-200 ease-out focus:border-[var(--color-ink)]/50"
              />
              <button
                type="submit"
                className="press-feedback flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-4 text-base font-semibold text-[var(--color-cream)] shadow-lg transition-transform duration-200 ease-out hover:scale-[1.05]"
              >
                Get My Code
                <ArrowRight size={18} weight="bold" />
              </button>
            </div>
            {error && (
              <p id="email-error" className="mt-2 px-2 text-sm text-[var(--color-ink)]">
                {error}
              </p>
            )}
          </form>
        )}
      </Reveal>
    </section>
  )
}
