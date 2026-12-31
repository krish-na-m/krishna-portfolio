// "currentColor" makes the arrow use the text color of its parent.
function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 34 16" aria-hidden="true">
      <path
        d="M2 8h29M25 2l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default ArrowIcon
