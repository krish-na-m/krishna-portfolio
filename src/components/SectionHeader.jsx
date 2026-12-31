function SectionHeader({ number, title, note }) {
  return (
    <div className="section-header">
      <span className="section-header__number" aria-hidden="true">
        ({number})
      </span>
      <h2 className="section-header__title">{title}</h2>
      <span className="section-header__note">{`// ${note}`}</span>
    </div>
  )
}

export default SectionHeader
