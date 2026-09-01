import logoUrl from '../../assets/brand/logo-full.svg'

export function Logo({ className = 'h-14' }: { className?: string }) {
  return <img src={logoUrl} alt="Sinners" className={`${className} w-auto select-none`} draggable={false} />
}
