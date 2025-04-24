import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getItem } from '../../helpers/localStorage';
import { Dropdown } from 'react-bootstrap';

const Header = () => {
  const location = useLocation();
  const authData = JSON.parse(getItem('authData') || '{}');

  const menus = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Business', to: '/business' },
    { label: 'Website Builder', to: '/website' },
    { label: 'AI chat', to: '/AI-chat' },
  ];

  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg">
        <div className="container custom-container">
          <NavLink className="navbar-brand" to="/">
            <img src="/img/logo.svg" alt="Logo" />
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {menus.map(({ label, to }, idx) => (
                <li className="nav-item" key={idx}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `nav-link ${
                        isActive || location.pathname.startsWith(to)
                          ? 'active'
                          : ''
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div class="profile-blk">
            <div class="profile-pic">
              <img src="img/user.png" alt="" />
            </div>
            <div class="profile-cont dropdown">
              <a
                href=""
                class="dropdown-toggle dtl-wrp"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <span className="usr-title">
                  {authData?.first_name}
                  {authData?.last_name ? ` ${authData.last_name}` : ''}
                </span>
                <span class="usr-desig">User</span>
              </a>
              <ul className="dropdown-menu ">
                <li>
                  <NavLink className="dropdown-item" to="/profile">
                    Profile
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/change-password">
                    Change password
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/logout">
                    Logout
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
