import { Navigate, Outlet } from 'react-router-dom';
import loginStore from '../store/loginReducer';
import userStore from '../store/userReducer';
import { useEffect } from 'react';
import { getItem } from '../helpers/localStorage';

function PrivateRoutes() {
  const { isLoggedIn } = loginStore();
  const { getUserById } = userStore();
  const authData = JSON.parse(getItem('authData'));

  useEffect(() => {
    getUserById(authData?.id);
  }, []);

  return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
}

export default PrivateRoutes;
