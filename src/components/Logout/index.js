import './index.css'

const Logout = props => {
  const {onToggle} = props

  return (
    <button type="button" className="button" onClick={onToggle}>
      Logout
    </button>
  )
}

export default Logout
