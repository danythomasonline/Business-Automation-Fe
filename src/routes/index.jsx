import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import { CategoryIndex } from '../components/CategoryManagement';
import LandingPage from '../components/LandingPage';
import SubCategory from '../components/SubCategory';
import UserLogin from '../components/UserLogin';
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
            // element: <Layout />,
            children: [
              {
                path: '/category',
                element: <CategoryIndex />,
              },
              {
                path: '/sub-category',
                element: <SubCategory />
              }
            ],
          },
        ],
      },
    ],
  },
]);
