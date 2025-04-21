import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import UserLogin from '../components/UserLogin';
import { GoogleOAuthProvider } from '@react-oauth/google';
import PublicRoutes from './PrivateRoutes';
import LandingPage from '../components/LandingPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <PublicRoutes />,
        children: [
          {
            path: '/',
            element: <LandingPage />,
          },
          {
            path: '/login/admin',
            element: <AdminLogin />,
          },
          {
            path: '/login',
            element: <UserLogin />,
          },
        ],
      },
    ],
  },
]);
