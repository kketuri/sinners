import wordmarkUrl from '../../assets/brand/wordmark.svg'

export function Logo({ className = 'h-8' }: { className?: string }) {
  return <img src={wordmarkUrl} alt="Sinners" className={`${className} w-auto select-none`} draggable={false} />
}
