import { NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="brand-block">
        <p className="brand-name">SmartLogix College</p>
        <span className="brand-tag">Future Ready • Community Focused</span>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Contact
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
