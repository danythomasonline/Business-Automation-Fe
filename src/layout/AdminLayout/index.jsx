import React from 'react';
import Sidemenu from './Sidemenu';
import Header from './Header';
import { Navigate, Outlet } from 'react-router-dom';

import '../../styles/admin-styles/scss/common.scss';
import '../../styles/user-styles/scss/forms.scss';
import '../../styles/admin-styles/scss/dashboard.scss';
import '../../styles/admin-styles/scss/sidebar.scss';
import '../../styles/admin-styles/scss/table-common.scss';
import '../../styles/admin-styles/scss/form-designs.scss';
import '../../styles/admin-styles/scss/modal-designs.scss';
import '../../styles/admin-styles/scss/prospect-modal.scss';
import '../../styles/admin-styles/scss/header.scss';
import '../../styles/admin-styles/scss/footer.scss';

const AdminLayout = () => {
  const user = JSON.parse(localStorage.getItem('authData'));
  if (user?.user_type !== '1') return <Navigate to="/" />;
  return (
    <div class="dashboard-wrp">
      <Sidemenu />
      <div class="page-cont-wrp">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
