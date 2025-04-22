import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import UserLogin from '../components/UserLogin';
import PrivateRoute from './PrivateRoute';
import PublicRoutes from './PublicRoutes';
import LandingPage from '../components/LandingPage';
import { CategoryIndex } from '../components/CategoryManagement';
import UserIndex from '../components/UserManagement';
import AdminLayout from '../components/Layout/AdminLayout';
import Dashboard from '../components/Dashboard';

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
                path: '/user-management',
                element: <UserIndex />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
