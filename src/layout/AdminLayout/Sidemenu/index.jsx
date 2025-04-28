import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import CommonActionModal from '../../../Common/CommonActionModal';

const Sidemenu = () => {
  const { logOutAction } = loginStore();
  const location = useLocation();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logOutAction();
    setShowLogoutModal(false);
  };

  const menus = [
    { label: 'Dashboard', to: '/admin-dashboard', icon: 'img/category-icon.svg' },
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
  return (
    <>
      <div className="sidebar">
      <div class="st-wrp">
        <button class="sidebar-toggle">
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
              <li className="menu-link">
                <NavLink
                  to={e?.to ? e?.to : ''}
                  onClick={e?.do}
                  className={`link ${
                    location?.pathname?.includes(e?.to) ? 'active' : ''
                  }`}
                >
                  <span className="ico">
                    <img src={e?.icon} alt="" />
                  </span>
                  <span className="txt">{e?.label}</span>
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
