import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { getItem } from '../../helpers/localStorage';
import { Dropdown } from 'react-bootstrap';
import loginStore from '../../store/loginReducer';

const Header = () => {
  const location = useLocation();
  const Navigate = useNavigate();
  const authData = JSON.parse(getItem('authData') || '{}');
  const { logOutAction } = loginStore();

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
          <Dropdown as="li" className="nav-item profile-blk">
            <Dropdown.Toggle
              as="div"
              className="nav-link d-flex align-items-center gap-2 p-0"
              id="profileDropdown"
            >
              <div className="profile-pic">
                <img src={authData?.image || 'img/user.png'} alt="user" />
              </div>

              <div className="profile-cont">
                <span className="usr-title">
                  {authData?.first_name}
                  {authData?.last_name ? ` ${authData.last_name}` : ''}
                </span>
                <span className="usr-desig d-block">User</span>
                <Dropdown.Menu align="end">
                  <Dropdown.Item as={Link} to="/userProfile">
                    Profile
                  </Dropdown.Item>

                  <Dropdown.Item
                    as={Link}
                    to="/change-password"
                    className="mob-only-items"
                  >
                    Change password
                  </Dropdown.Item>

                  <Dropdown.Item
                    as="button"
                    type="button"
                    className="mob-only-items"
                    onClick={logOutAction}
                  >
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </div>
            </Dropdown.Toggle>
          </Dropdown>
        </div>
      </nav>
    </header>
  );
};

export default Header;
