import React from 'react';
import Header from './Header';
import { Navigate, Outlet } from 'react-router-dom';

import '../../styles/user-styles/scss/common.scss';
import '../../styles/user-styles/scss/dashboard.scss';
import '../../styles/user-styles/scss/header.scss';
import '../../styles/user-styles/scss/footer.scss';
import '../../styles/user-styles/scss/forms.scss';
import '../../styles/user-styles/scss/modal.scss';
import '../../styles/user-styles/scss/prospect-modal.scss';

const UserLayout = () => {
  const user = JSON.parse(localStorage.getItem('authData'));
  if (user?.user_type !== '2') return <Navigate to="/" />;
  return (
    <div className="dashboard-outer">
      <Header />
      <Outlet />
    </div>
  );
};

export default UserLayout;
