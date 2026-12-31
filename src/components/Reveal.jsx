import useInView from '../hooks/useInView.js'

// Fades its children in when they scroll into view.
function Reveal({ children }) {
  const [ref, isInView] = useInView()

  return (
    <div ref={ref} className={isInView ? 'reveal reveal--visible' : 'reveal'}>
      {children}
    </div>
  )
}

export default Reveal
