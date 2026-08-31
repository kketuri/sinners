import { ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { type FormEvent, useState } from 'react'
import { Mascot } from '../brand/Mascot'
import { Reveal } from '../Reveal'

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
    <section id="cta" className="px-5 py-20 sm:px-8 sm:py-28">
      <Reveal
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-20"
        style={{ background: 'linear-gradient(155deg, var(--color-teal-800), var(--color-ink))' }}
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-sin-red)]/15">
          <Mascot className="h-11 w-11" />
        </div>

        <h2 className="mx-auto mt-6 max-w-lg font-display text-4xl font-extrabold leading-tight text-[var(--color-cream)] sm:text-5xl">
          Give in already.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-[var(--color-cream-dim)]">
          Get 15% off your first pack and first word on new flavors.
        </p>

        {submitted ? (
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-full border border-[var(--color-candy-olive)]/40 bg-[var(--color-candy-olive)]/10 px-6 py-4 text-[var(--color-cream)]">
            <CheckCircle size={20} weight="fill" className="text-[var(--color-candy-olive)]" />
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
                className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-4 text-base text-[var(--color-cream)] placeholder:text-[var(--color-cream-dim)]/70 outline-none transition-colors duration-200 ease-out focus:border-[var(--color-sin-red)]"
              />
              <button
                type="submit"
                className="press-feedback flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-sin-red)] px-6 py-4 text-base font-semibold text-[var(--color-ink)] shadow-[var(--shadow-glow-red)] transition-transform duration-200 ease-out hover:scale-[1.03]"
              >
                Get My Code
                <ArrowRight size={18} weight="bold" />
              </button>
            </div>
            {error && (
              <p id="email-error" className="mt-2 px-2 text-sm text-[var(--color-sin-red)]">
                {error}
              </p>
            )}
          </form>
        )}
      </Reveal>
    </section>
  )
}
