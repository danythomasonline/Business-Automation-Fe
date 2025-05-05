import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import CommonActionModal from '../../../Common/CommonActionModal';
import { Tooltip } from 'react-tooltip';

const Sidemenu = ({ isExpanded, setIsExpanded }) => {
  const { logOutAction } = loginStore();
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState({}); // 🔽 tracks dropdown state

  const handleLogout = () => {
    logOutAction();
    setShowLogoutModal(false);
  };

  const toggleMenu = (label) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const menus = [
    {
      label: 'Dashboard',
      to: '/admin-dashboard',
      icon: 'img/category-icon.svg',
    },
    {
      label: 'User/Client Management',
      to: '/user-management',
      icon: 'img/usr-mngmnt.svg',
    },
    {
      label: 'Settingssssssssssss',
      icon: 'img/settings.svg',
      children: [
        {
          label: 'Category Management',
          to: '/category-management',
          icon: 'img/category.svg',
        },
        {
          label: 'Sub-Category Management',
          to: '/sub-category-management',
          icon: 'img/sub-category-icon.svg',
        },
        {
          label: 'Profile',
          to: '/adminProfile',
          icon: 'img/user-access.svg',
        },
        {
          label: 'Change Password',
          to: '/admin-change-password',
          icon: 'img/change-passwd.svg',
        },
      ],
    },
    {
      label: 'Logout',
      icon: 'img/usr-mngmnt.svg',
      do: (e) => {
        e?.preventDefault();
        setShowLogoutModal(true);
      },
    },
  ];

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth <= 992;
      setIsMobile(isNowMobile);
      setIsExpanded(!isNowMobile);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleHamperClick = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleOptionClick = () => {
    if (isMobile) {
      setIsExpanded(false);
    }
  };

  return (
    <>
      <div className={`sidebar ${isExpanded ? 'show' : ''}`}>
        <div className="st-wrp">
          <button className="sidebar-toggle" onClick={handleHamperClick}>
            <img src="img/chevron-back.svg" alt="" />
          </button>
        </div>
        <div className="logoWrp">
          <a href="#" className="logo">
            <img src="img/logo-dark.svg" alt="dashboard" />
          </a>
          <a href="#" className="short-logo">
            <img src="img/short-logo.svg" alt="dashboard" />
          </a>
        </div>

        <div className="menuWrp">
          <ul className="menu">
            {menus.map((menu, idx) => (
              <React.Fragment key={idx}>
                <li
                  className="menu-link"
                  data-tooltip-id="view"
                  data-tooltip-content={menu.label}
                >
                  {menu.to ? (
                    <NavLink
                      to={menu.to}
                      onClick={(event) => {
                        menu.do?.(event);
                        handleOptionClick(menu.to);
                      }}
                      className={`link ${
                        location.pathname.includes(menu.to) ? 'active' : ''
                      }`}
                    >
                      <span className="ico">
                        <img src={menu.icon} alt="" />
                      </span>
                      <span className="txt">{menu.label}</span>
                      {!isExpanded && (
                        <Tooltip className="tooltip-action" id="view" />
                      )}
                    </NavLink>
                  ) : menu.children ? (
                    <div
                      className={`link has-submenu ${
                        expandedMenus[menu.label] ? 'open' : ''
                      }`}
                      onClick={() => toggleMenu(menu.label)}
                    >
                      <span className="ico">
                        <img src={menu.icon} alt="" />
                      </span>
                      <span className="txt">{menu.label}</span>
                      <span className="arrow">
                        {expandedMenus[menu.label] ? '' : ''}
                      </span>
                    </div>
                  ) : (
                    <div
                      className="link"
                      onClick={(e) => {
                        menu.do?.(e);
                        handleOptionClick();
                      }}
                    >
                      <span className="ico">
                        <img src={menu.icon} alt="" />
                      </span>
                      <span className="txt">{menu.label}</span>
                    </div>
                  )}
                </li>

                {menu.children && expandedMenus[menu.label] && (
                  <ul className="submenu">
                    {menu.children.map((subItem, subIdx) => (
                      <li
                        key={subIdx}
                        className="submenu-link"
                        data-tooltip-id="view"
                        data-tooltip-content={subItem.label}
                      >
                        <NavLink
                          to={subItem.to}
                          onClick={() => handleOptionClick(subItem.to)}
                          className={`link ${
                            location.pathname.includes(subItem.to)
                              ? 'active'
                              : ''
                          }`}
                        >
                          <span className="ico">
                            <img src={subItem.icon} alt="" />
                          </span>
                          <span className="txt">{subItem.label}</span>
                          {!isExpanded && (
                            <Tooltip className="tooltip-action" id="view" />
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </React.Fragment>
            ))}
          </ul>
        </div>
        <div className="side-btm">
          <img src="img/sidenav-btm-bg.png" alt="side nav btm img" />
        </div>
      </div>

      {showLogoutModal && (
        <CommonActionModal
          showModal={showLogoutModal}
          closeModal={() => setShowLogoutModal(false)}
          title="Are you sure you want to logout?"
          isLogout
          handleAction={handleLogout}
        />
      )}
    </>
  );
};

export default Sidemenu;
