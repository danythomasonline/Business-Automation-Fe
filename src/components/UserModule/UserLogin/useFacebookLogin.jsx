import { useCallback } from 'react';
import loginStore from '../../../store/loginReducer';

const useFacebookLogin = () => {
  const { loginAction } = loginStore();

  const login = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!window.FB) {
        reject(new Error('Facebook SDK not initialized.'));
        return;
      }

      window.FB.login(
        (response) => {
          if (response.authResponse) {
            const { accessToken } = response.authResponse;
            loginAction({ token: accessToken, sso_type: 'fb' });
          } else {
            reject(
              new Error('User cancelled login or did not fully authorize.')
            );
          }
        },
        { scope: 'public_profile,email' }
      );
    });
  }, []);

  return login;
};

export default useFacebookLogin;
