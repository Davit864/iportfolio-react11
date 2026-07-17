import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <header id="header" className={`header dark-background d-flex flex-column${menuOpen ? ' header-show' : ''}`}>
      <i
        className={`header-toggle d-xl-none bi ${menuOpen ? 'bi-x' : 'bi-list'}`}
        onClick={toggleMenu}
      ></i>

      <div className="profile-img">
        <img src="/assets/img/my-profile-img.jpg" alt="" className="img-fluid rounded-circle" />
      </div>

      <NavLink to="/" className="logo d-flex align-items-center justify-content-center" onClick={closeMenu}>
        <h1 className="sitename">Van Davit</h1>
      </NavLink>

      <div className="social-links text-center">
        <a href="#" className="twitter"><i className="bi bi-twitter-x"></i></a>
        <a href="#" className="facebook"><i className="bi bi-facebook"></i></a>
        <a href="#" className="instagram"><i className="bi bi-instagram"></i></a>
        <a href="#" className="google-plus"><i className="bi bi-skype"></i></a>
        <a href="#" className="linkedin"><i className="bi bi-linkedin"></i></a>
      </div>

      <nav id="navmenu" className="navmenu">
        <ul>
          <li>
            <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
              <i className="bi bi-house navicon"></i>Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={navLinkClass} onClick={closeMenu}>
              <i className="bi bi-person navicon"></i> About
            </NavLink>
          </li>
          <li>
            <NavLink to="/resume" className={navLinkClass} onClick={closeMenu}>
              <i className="bi bi-file-earmark-text navicon"></i> Resume
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={navLinkClass} onClick={closeMenu}>
              <i className="bi bi-envelope navicon"></i> Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
