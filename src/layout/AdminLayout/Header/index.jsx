import React, { useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import loginStore from '../../../store/loginReducer';
import { Link, useNavigate } from 'react-router-dom';
import { getItem } from '../../../helpers/localStorage';
import CommonActionModal from '../../../Common/CommonActionModal';
import userStore from '../../../store/userReducer';

const Header = () => {
  const Navigate = useNavigate();
  const { logOutAction } = loginStore();
  const authData = JSON.parse(getItem('authData'));
  const { userDetail } = userStore();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    logOutAction();
    setShowLogoutModal(false);
  };
  return (
    <>
      <div className="dashboard-header">
        <header className="dashboard-header">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-md-2"></div>
              <div className="col-md-10 actn-col">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <a
                      className="nav-link user-drop dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="img/notification.svg" alt="notification" />
                    </a>
                    <ul className="dropdown-menu notify-list">
                      <li>
                        <a className="dropdown-item" href="#">
                          <span className="prof-pic">
                            <img src="img/notify-profile.png" alt="profile" />
                          </span>
                          <div className="info">
                            <span className="name">
                              New user signed up: <span>Benjamin Ross</span>
                            </span>
                            <span className="date">04/24/1992</span>
                          </div>
                        </a>
                      </li>
                      <li className="mob-only-items">
                        <hr className="dropdown-divider" />
                      </li>
                      <li className="mob-only-items">
                        <a className="dropdown-item" href="#">
                          <span className="prof-pic">
                            <img src="img/notify-profile.png" alt="profile" />
                          </span>
                          <div className="info">
                            <span className="name">
                              New user signed up: <span>Benjamin Ross</span>
                            </span>
                            <span className="date">04/24/1992</span>
                          </div>
                        </a>
                      </li>
                      <li className="mob-only-items">
                        <hr className="dropdown-divider" />
                      </li>
                      <li className="mob-only-items">
                        <a className="dropdown-item" href="#">
                          <span className="prof-pic">
                            <img src="img/notify-profile.png" alt="profile" />
                          </span>
                          <div className="info">
                            <span className="name">
                              New user signed up: <span>Benjamin Ross</span>
                            </span>
                            <span className="date">04/24/1992</span>
                          </div>
                        </a>
                      </li>
                    </ul>
                  </li>

                  <Dropdown as="li" className="nav-item user-drop-dwn">
                    <div className="usr-img">
                      <img
                        src={
                          userDetail?.photo ? userDetail.photo : 'img/user-pic.png'
                        }
                        alt="user"
                      />
                    </div>
                    <Dropdown.Toggle
                      as="a"
                      className="nav-link"
                      href="#"
                      role="button"
                    >
                      <div className="user-detai">
                        <span className="user-name">
                          {authData?.first_name}
                          {authData?.last_name ? ` ${authData.last_name}` : ''}
                        </span>

                        <span className="user-position">Admin</span>
                      </div>
                    </Dropdown.Toggle>
                    <Dropdown.Menu as="ul" renderOnMount>
                      <li>
                        <Dropdown.Item
                          as="a"
                          href="#"
                          onClick={() => {
                            Navigate('/adminProfile');
                          }}
                        >
                          <span className="img">
                            <img src="img/Profile_view.svg" alt="profile" />
                          </span>
                          <span className="name">My Profile</span>
                        </Dropdown.Item>
                      </li>
                      <li className="mob-only-items">
                        <Dropdown.Divider />
                      </li>
                      <li className="mob-only-items">
                        <Dropdown.Item as="a" href="#">
                        <Link to="admin-change-password">
                          <span className="ico">
                            <img src="img/change-password.svg" alt="Channels" />
                          </span>
                          <span className="name">Change Password</span>
                          </Link>
                        </Dropdown.Item>
                      </li>
                      <li className="mob-only-items">
                        <Dropdown.Divider />
                      </li>
                      <li className="mob-only-items">
                        <Dropdown.Item
                          as="a"
                          href="#"
                          onClick={() => {
                            setShowLogoutModal(true);
                          }}
                        >
                          <span className="ico">
                            <img src="img/Sign_out.svg" alt="Privacy" />
                          </span>
                          <span className="txt">Logout</span>
                        </Dropdown.Item>
                      </li>
                    </Dropdown.Menu>
                  </Dropdown>
                </ul>
              </div>
            </div>
          </div>
        </header>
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

export default Header;
