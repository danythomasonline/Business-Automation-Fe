import { Navigate, Outlet } from 'react-router-dom';
import loginStore from '../store/loginReducer';

function PrivateRoutes() {
  const { isLoggedIn } = loginStore();
  return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
}

export default PrivateRoutes;
