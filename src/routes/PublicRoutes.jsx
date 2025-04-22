import { GoogleOAuthProvider } from '@react-oauth/google';
import { Suspense } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import loginStore from '../store/loginReducer';

function PublicRoutes() {
  const { isLoggedIn } = loginStore();

  return (
    <Suspense fallback={<div />}>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        {isLoggedIn ? (
          <Navigate to="/dashboard" />
        ) : (
          <div className="outer">
            <Outlet />
          </div>
        )}
      </GoogleOAuthProvider>
    </Suspense>
  );
}

export default PublicRoutes;
