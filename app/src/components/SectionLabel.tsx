interface SectionLabelProps {
  text: string
  color?: 'gold' | 'amber'
}

export default function SectionLabel({ text, color = 'gold' }: SectionLabelProps) {
  return (
    <span className={`text-label ${color === 'amber' ? 'text-amber' : 'text-gold'}`}>
      {text}
    </span>
  )
}
