import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import { CategoryIndex } from '../components/CategoryManagement';
import Dashboard from '../components/Dashboard';
import LandingPage from '../components/LandingPage';
import AdminLayout from '../components/Layout/AdminLayout';
import SubCategory from '../components/SubCategory';
import UserLogin from '../components/UserLogin';
import UserIndex from '../components/UserManagement';
import UserProfile from '../components/UserManagement/UserProfile';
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
                        ],
                    },
                ],
            },
        ],
    },
]);
