import { Navigate, Outlet } from 'react-router-dom';
import loginStore from '../store/loginReducer';

const RoleRoute = ({ allowedRole }) => {
  const { logOutAction } = loginStore.getState();
  const routes = { 1: 'admin-dashboard', 2: 'dashboard' };
  const user = JSON.parse(localStorage.getItem('authData'));
  if (!user?.user_type) logOutAction();
  if (user.user_type !== allowedRole)
    return <Navigate to={routes[user?.user_type]} />;

  return <Outlet />;
};

export default RoleRoute;
