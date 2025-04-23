import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminModule/AdminLogin';
import { CategoryIndex } from '../components/AdminModule/CategoryManagement';
import Dashboard from '../components/AdminModule/Dashboard';
import SubCategory from '../components/AdminModule/SubCategory';
import UserIndex from '../components/AdminModule/UserManagement';
import UserProfile from '../components/AdminModule/UserManagement/UserProfile';
import ChangePassword from '../components/CommonModule/ChangePassword';
import LandingPage from '../components/CommonModule/LandingPage';
import UserLogin from '../components/UserModule/UserLogin';
import AdminLayout from '../layout/AdminLayout';
import PrivateRoute from './PrivateRoute';
import PublicRoutes from './PublicRoutes';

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
      {
        element: <PrivateRoute />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              {
                path: '/dashboard',
                element: <Dashboard />,
              },
              {
                path: '/category-management',
                element: <CategoryIndex />,
              },
              {
                path: '/sub-category-management',
                element: <SubCategory />,
              },
              {
                path: '/user-management',
                element: <UserIndex />,
              },
              {
                path: '/userProfile',
                element: <UserProfile />,
              },
              {
                path: '/change-password',
                element: <ChangePassword />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
