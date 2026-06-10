import {Component} from 'react'
import Login from '../Login'
import Logout from '../Logout'
import Message from '../Message'
import './index.css'

class Home extends Component {
  state = {isLoggedIn: false}

  onToggle = () => {
    this.setState(prevState => ({
      isLoggedIn: !prevState.isLoggedIn,
    }))
  }

  render() {
    const {isLoggedIn} = this.state

    return (
      <div className="container">
        <div className="login-card">
          <Message isLoggedIn={isLoggedIn} />

          {isLoggedIn ? (
            <Logout onToggle={this.onToggle} />
          ) : (
            <Login onToggle={this.onToggle} />
          )}
        </div>
      </div>
    )
  }
}
export default Home
