import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import AdminLogin from '../components/AdminLogin';
import UserLogin from '../components/UserLogin';
import { GoogleOAuthProvider } from '@react-oauth/google';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/login/admin',
        element: (
          <GoogleOAuthProvider clientId="896196434330-n3p2udust3f94b2riamrkchv1tojq5ip.apps.googleusercontent.com">
            <AdminLogin />
          </GoogleOAuthProvider>
        ),
      },
      {
        path: '/login',
        element: (
          <GoogleOAuthProvider clientId="896196434330-n3p2udust3f94b2riamrkchv1tojq5ip.apps.googleusercontent.com">
            <UserLogin />
          </GoogleOAuthProvider>
        ),
      },
    ],
  },
]);
