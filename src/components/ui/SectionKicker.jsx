function SectionKicker({ number, label, light = false }) {
  return (
    <div className={`section-kicker${light ? ' section-kicker-light' : ''}`}>
      <span>{number}</span>
      <span className="kicker-rule" />
      {label}
    </div>
  )
}

export default SectionKicker
