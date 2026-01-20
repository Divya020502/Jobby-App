import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {MdWork} from 'react-icons/md'
import {FiLogOut} from 'react-icons/fi'
import './index.css'

const Header = props => {
  const {history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header-container">
      <div className="logo-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/" className="nav-link home-link">
            <AiFillHome className="nav-icon" />
            <span className="nav-text">Home</span>
          </Link>
        </li>
        <li>
          <Link to="/jobs" className="nav-link jobs-link">
            <MdWork className="nav-icon" />
            <span className="nav-text">Jobs</span>
          </Link>
        </li>
        <li>
          <button
            type="button"
            onClick={onClickLogout}
            className="logout-button"
          >
            <FiLogOut className="nav-icon" />
            <span className="nav-text">Logout</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
