import './index.css'

const Login = props => {
  const {onToggle} = props

  return (
    <button type="button" className="button" onClick={onToggle}>
      Login
    </button>
  )
}

export default Login
