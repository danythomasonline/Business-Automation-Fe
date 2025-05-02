import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import CommonActionModal from '../../../Common/CommonActionModal';
import { Tooltip } from 'react-tooltip';

const Sidemenu = ({ isExpanded, setIsExpanded }) => {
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

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  // ✅ Set correct initial sidebar state on mount and on resize
  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth <= 992;
      setIsMobile(isNowMobile);
      setIsExpanded(!isNowMobile); // expanded on desktop, collapsed on mobile
    };

    handleResize(); // set once on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ✅ Toggle sidebar
  const handleHamperClick = () => {
    setIsExpanded((prev) => !prev);
  };

  // ✅ Collapse on mobile after clicking menu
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
                    handleOptionClick(e?.to);
                  }}
                  className={`link ${
                    location?.pathname?.includes(e?.to) ? 'active' : ''
                  }`}
                >
                  <span className="ico">
                    <img src={e?.icon} alt="" />
                  </span>
                  <span className="txt">{e?.label}</span>
                  {!isExpanded && (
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
