import mascotUrl from '../../assets/brand/mascot-mark.svg'

export function Mascot({ className }: { className?: string }) {
  return <img src={mascotUrl} alt="" className={className} draggable={false} />
}
