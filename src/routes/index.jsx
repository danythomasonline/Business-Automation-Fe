import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import UserLogin from '../components/UserLogin';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/login/admin', element: <AdminLogin /> },
      { path: '/login', element: <UserLogin /> },
    ],
  },
]);
