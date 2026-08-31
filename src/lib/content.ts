export const INGREDIENTS = [
  {
    name: 'Caffeine',
    amount: '100mg',
    note: 'Natural, sourced from green coffee bean. One gummy, one real jolt.',
    color: 'var(--color-sin-red)',
    big: true,
  },
  {
    name: 'Taurine',
    amount: '250mg',
    note: 'Sharpens reaction time without the jitters.',
    color: 'var(--color-candy-blue)',
  },
  {
    name: 'Vitamin B12',
    amount: '150%DV',
    note: 'Keeps the energy steady, not spiky.',
    color: 'var(--color-candy-orange)',
  },
  {
    name: 'Green Tea Extract',
    amount: '50mg',
    note: 'Gentle L-theanine calm to counter the buzz.',
    color: 'var(--color-candy-olive)',
  },
  {
    name: 'Real Fruit Juice',
    amount: '2g',
    note: 'No artificial aftertaste, just flavor.',
    color: 'var(--color-candy-lilac)',
  },
] as const

export const BENEFITS = [
  {
    key: 'energized',
    title: 'Energized',
    stat: '100mg',
    statLabel: 'clean caffeine per pack',
    body: 'A real, fast lift that skips the crash. Chew two, feel it in ten minutes.',
    color: 'var(--color-sin-red)',
  },
  {
    key: 'focused',
    title: 'Focused',
    stat: '45min',
    statLabel: 'average deep-focus window',
    body: 'Taurine and B12 keep your head clear through the whole meeting, set, or shift.',
    color: 'var(--color-candy-blue)',
  },
  {
    key: 'workouts',
    title: 'Pre-Workout',
    stat: '2x',
    statLabel: 'faster to kick in than a drink',
    body: 'No can to chug. Chew before the warm-up, feel it before the first set.',
    color: 'var(--color-candy-orange)',
  },
] as const

export const BRAND_SCENES = [
  {
    title: 'The Vending Heist',
    body: 'Caught mid-robbery, every single time. He never leaves a pack behind.',
    bg: 'var(--color-teal-800)',
    accent: 'var(--color-sin-red)',
  },
  {
    title: 'The Factory Floor',
    body: 'Surfing the conveyor belt straight into the mixing vat. Quality control, allegedly.',
    bg: 'var(--color-teal-900)',
    accent: 'var(--color-candy-blue)',
  },
  {
    title: 'The Corner Store',
    body: 'Jar by jar, shelf by shelf. The owner knows, and lets it happen anyway.',
    bg: 'var(--color-teal-700)',
    accent: 'var(--color-candy-orange)',
  },
] as const

export const FLAVORS = [
  {
    name: 'Mango Menace',
    body: 'Sun-ripe mango with a coral-red kick.',
    colors: ['var(--color-candy-orange)', 'var(--color-sin-red)'],
    big: true,
  },
  {
    name: 'Blue Raspberry Riot',
    body: 'Electric, tart, gone in one chew.',
    colors: ['var(--color-candy-blue)', 'var(--color-candy-lilac)'],
    big: false,
  },
  {
    name: 'Sour Cherry Bomb',
    body: 'Sharp sour shell, sweet payoff.',
    colors: ['var(--color-sin-red)', 'var(--color-candy-coral)'],
    big: false,
  },
  {
    name: 'Tropical Trouble',
    body: 'Pineapple and lime, no apologies.',
    colors: ['var(--color-candy-olive)', 'var(--color-candy-orange)'],
    big: false,
  },
] as const

export const TESTIMONIALS = [
  {
    quote: 'Two gummies replaced my afternoon energy drink. No crash, no jitters, no plastic can in my bag.',
    name: 'Priya Nakamura',
    role: 'Software engineer',
  },
  {
    quote: 'I keep a pack in my gym bag. Kicks in faster than a scoop of pre-workout ever did.',
    name: 'Marcus Deleon',
    role: 'Powerlifting coach',
  },
  {
    quote: 'Focused for the whole shift, no shakiness by hour six. Also, they taste like actual candy.',
    name: 'Ines Falcao',
    role: 'ER nurse',
  },
] as const
