import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import CommonActionModal from '../../../Common/CommonActionModal';
import { Tooltip } from 'react-tooltip';

const Sidemenu = () => {
  const { logOutAction } = loginStore();
  const location = useLocation();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logOutAction();
    setShowLogoutModal(false);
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
      label: 'Category Management',
      to: '/category-management',
      icon: 'img/store-mngmnt.svg',
    },
    {
      label: 'Sub-Category Management',
      to: 'sub-category-management',
      icon: 'img/category-icon.svg',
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

  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  const handleHamperClick = () => {
    if (window.innerWidth <= 992) {
      setIsExpanded((prev) => !prev);
    }
  };

  const handleOptionClick = () => {
    if (window.innerWidth <= 992) {
      setIsExpanded(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992);
      if (window.innerWidth >= 992) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <div
        className={`sidebar ${
          (isMobile && isExpanded) || !isMobile ? 'show' : ''
        }`}
      >
        <div className="st-wrp">
          <button className="sidebar-toggle" onClick={handleHamperClick}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <div className="logoWrp">
          <a href="#" className="logo">
            <img src="img/logo-dark.svg" alt="dashboard" />
          </a>
        </div>

        <div className="menuWrp">
          <ul className="menu">
            {menus?.map((e) => (
              <li
                className="menu-link"
                data-tooltip-id="view"
                data-tooltip-content={e?.label}
              >
                <NavLink
                  to={e?.to ? e?.to : ''}
                  onClick={(event) => {
                    e?.do?.(event);
                    handleOptionClick();
                  }}
                  className={`link ${
                    location?.pathname?.includes(e?.to) ? 'active' : ''
                  }`}
                >
                  <span className="ico">
                    <img src={e?.icon} alt="" />
                  </span>
                  <span className="txt">{e?.label}</span>
                  {isMobile && !isExpanded && (
                    <Tooltip className="tooltip-action" id="view" />
                  )}
                </NavLink>
              </li>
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
