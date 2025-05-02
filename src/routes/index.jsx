import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminModule/AdminLogin';
import { CategoryIndex } from '../components/AdminModule/CategoryManagement';
import Dashboard from '../components/AdminModule/Dashboard';
import SubCategory from '../components/AdminModule/SubCategory';
import UserIndex from '../components/AdminModule/UserManagement';
import UserProfile from '../components/AdminModule/UserManagement/UserProfile';
import ChangePassword from '../components/CommonModule/ChangePassword';
import ForgotPassword from '../components/CommonModule/ForgotPassword';
import LandingPage from '../components/CommonModule/LandingPage';
import UserDashboard from '../components/UserModule/Dashboard';
import UserLogin from '../components/UserModule/UserLogin';
import Business from '../components/UserModule/Business';
import { lazy } from 'react';
const UserLayout = lazy(() => import('../layout/UserLayout'));
const AdminLayout = lazy(() => import('../layout/AdminLayout'));
import PrivateRoute from './PrivateRoute';
import PublicRoutes from './PublicRoutes';
import RoleRoute from './RoleRoute';
import ResetPassword from '../components/CommonModule/ResetPassword';
import Page404 from '../Common/Page404';
import View from '../components/UserModule/Business/View';
import SignUp from '../components/UserModule/SignUp';
import VerifyOtp from '../components/UserModule/VerifyOtp';
import LinkedInPopup from '../components/UserModule/UserLogin/LinkedInPopup';
import Website from '../components/UserModule/Website';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Page404 />,
    children: [
      {
        element: <PublicRoutes />,
        children: [
          {
            path: '/',
            element: <LandingPage />,
          },
          {
            path: '/admin-login',
            element: <AdminLogin />,
          },
          {
            path: '/login',
            element: <UserLogin />,
          },
          {
            path: '/linkedin-popup',
            element: <LinkedInPopup />,
          },
          {
            path: '/signup',
            element: <SignUp />,
          },
          {
            path: '/forgot-password',
            element: <ForgotPassword />,
          },
          {
            path: '/verify-link/:id',
            element: <ResetPassword />,
          },
          {
            path: '/otp-verification/:id',
            element: <VerifyOtp />,
          },
        ],
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            element: <RoleRoute allowedRole="1" />,
            children: [
              {
                element: <AdminLayout />,
                children: [
                  { path: 'admin-dashboard', element: <Dashboard /> },
                  { path: 'category-management', element: <CategoryIndex /> },
                  { path: 'sub-category-management', element: <SubCategory /> },
                  { path: 'user-management', element: <UserIndex /> },
                  { path: 'adminProfile', element: <UserProfile /> },
                  {
                    path: 'admin-change-password',
                    element: <ChangePassword />,
                  },
                ],
              },
            ],
          },
          {
            element: <RoleRoute allowedRole="2" />, // User Routes
            children: [
              {
                element: <UserLayout />,
                children: [
                  { path: 'dashboard', element: <UserDashboard /> },
                  {
                    path: 'change-password',
                    element: (
                      <div className=" inner-wrp">
                        <ChangePassword />
                      </div>
                    ),
                  },
                  {
                    path: 'userProfile',
                    element: (
                      <div className=" inner-wrp">
                        <UserProfile />{' '}
                      </div>
                    ),
                  },
                  { path: 'business', element: <Business /> },
                  { path: 'business/:id', element: <View /> },
                  { path: 'website-builder', element: <Website /> },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
