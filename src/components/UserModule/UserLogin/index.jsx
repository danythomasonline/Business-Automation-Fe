import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, NavLink } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import toastStore from '../../../store/toastReducer';
import '../../../styles/user-styles/scss/common.scss';
import '../../../styles/user-styles/scss/footer.scss';
import '../../../styles/user-styles/scss/forms.scss';
import '../../../styles/user-styles/scss/header.scss';
import '../../../styles/user-styles/scss/signin.scss';
import useFacebookLogin from './useFacebookLogin';
import useFacebookSDK from './useFacebookSDK';

const UserLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const isFacebookSdkLoaded = useFacebookSDK('2747498202099063');
  const facebookLogin = useFacebookLogin();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);
  const { loginAction, loginLoading } = loginStore();
  const { setError } = toastStore();

  const loginWithLinkedIn = () => {
    const clientId = import.meta.env.VITE_APP_CLIENT_ID;
    const redirectUri = 'https://ba-dev.spericorn.com/linkedin-popup'; // this needs to exist
    const scope = encodeURIComponent('openid profile email');

    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&scope=${scope}&state=123456&redirect_uri=${encodeURIComponent(
      redirectUri
    )}`;

    const width = 600,
      height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    const popup = window.open(
      authUrl,
      'Linkedin',
      `menubar=no,location=no,resizable=no,scrollbars=no,status=no,width=${width},height=${height},top=${top},left=${left}`
    );

    const handleMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      const { code } = event.data;

      if (code) {
        console.log(code);
        loginAction({
          token: code,
          sso_type: 'linkedIn',
        });
      } else {
        setError('Something went wrong. Please contact support');
      }

      window.removeEventListener('message', handleMessage);
      popup?.close();
    };

    window.addEventListener('message', handleMessage);
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        const { access_token } = response;
        const data = await axios.get(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${access_token}`,
            },
          }
        );
        if (data) {
          loginAction({
            token: access_token,
            tokenType: 'Bearer',
            sso_type: 'google',
            user_type: '2',
          });
        }
      } catch (error) {
        console.log(error);
        setError('Something went wrong. Please contact support.');
      }
    },
  });

  const loginWithInstagram = () => {
    const authUrl = `https://api.instagram.com/oauth/authorize?client_id=2747498202099063&redirect_uri=http://localhost:5000&scope=user_profile,user_media&response_type=code`;

    const width = 600,
      height = 700;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;

    window.open(
      authUrl,
      '_blank',
      `width=${width},height=${height},top=${top},left=${left}`
    );
  };

  const onSubmit = (data) => {
    loginAction({ ...data, user_type: '2' });
  };
  return (
    <div className="outer-wrp">
      <div className="island-wrp">
        <div class="content-in-wrp">
          <div className="title-sec">Login to Your Account</div>
          {/* <div className="desc-sec">
            Donec dictum tristique porta. Etiam convallis lorem lobortis nulla
            molestie, nec tincidunt ex ullamcorper. Quisque ultrices lobortis
            elit sed
          </div> */}
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="form-wrp">
          <div className="inner-container">
            <div className="content-in-wrp">
              <div className="form-area">
                <div className="input-area">
                  <div className="inp-grp">
                    <div className="icon-blk">
                      <img src="/img/user-icon.svg" alt="" />
                    </div>
                    <input
                      {...register('email', {
                        required: 'Please enter your email',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address',
                        },
                      })}
                      type="text"
                      className="form-contrl"
                      placeholder="Enter Your Email"
                    />
                    {errors?.email?.message && (
                      <span className="error">{errors?.email?.message}</span>
                    )}
                  </div>
                  <div className="inp-grp pwd">
                    <div className="icon-blk">
                      <img src="/img/mail-icon.svg" alt="" />
                    </div>
                    <input
                      {...register('password', {
                        required: 'Please enter your password',
                        validate: (value) =>
                          !/\s/.test(value) || 'Password cannot contain spaces',
                      })}
                      type={passwordVisible ? 'text' : 'password'}
                      className="form-contrl"
                      placeholder="Enter Your Password"
                      onKeyDown={(e) => {
                        if (e.key === ' ') {
                          e.preventDefault();
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="eye-icon show"
                      onClick={togglePasswordVisibility}
                    >
                      <img
                        src={
                          passwordVisible
                            ? '/img/eye-icon-cross.svg'
                            : '/img/eye.svg'
                        }
                        alt=""
                      />
                    </button>
                    {errors?.password?.message && (
                      <span className="error">{errors?.password?.message}</span>
                    )}
                  </div>
                  <div className="accept-row">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        value=""
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        for="flexCheckDefault"
                      >
                        Remember me
                      </label>
                    </div>
                    <Link to="/forgot-password" className="link" href="#">
                      Forgot Password?
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-in-wrp">
            <div className="btn-wrp">
              <button type="submit" className="btn btn-primary">
                {loginLoading ? (
                  <>
                    <style>
                      {`@keyframes spin { to { transform: rotate(360deg); } }`}
                    </style>
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        border: '2px solid #ccc',
                        borderTop: '2px solid #333',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite',
                      }}
                    />
                  </>
                ) : (
                  'Login'
                )}
              </button>
            </div>
            <div className="acc-blk">
              Don’t have an account?{' '}
              <NavLink className="link" to="/signup">
                {' '}
                Sign up
              </NavLink>
            </div>
            <div className="or-blk">
              <span className="txt">Or</span>
            </div>
            <div className="sco-wrp">
              <NavLink to="" className="soc-link" onClick={loginWithGoogle}>
                <img src="/img/soc-1.svg" alt="" />
              </NavLink>
              <NavLink
                to=""
                className="soc-link"
                onClick={() => {
                  if (isFacebookSdkLoaded) facebookLogin();
                }}
                disabled={!isFacebookSdkLoaded}
              >
                <img src="/img/soc-2.svg" alt="" />
              </NavLink>

              <NavLink
                to=""
                className="soc-link"
                onClick={() => {
                  if (isFacebookSdkLoaded) loginWithInstagram();
                }}
                disabled={!isFacebookSdkLoaded}
              >
                <img src="/img/soc-3.svg" alt="" />
              </NavLink>

              <NavLink to="" className="soc-link" onClick={loginWithLinkedIn}>
                <img src="/img/soc-4.svg" alt="" />
              </NavLink>
            </div>
          </div>
        </form>
        <div className="privacy-wrp">
          <a
            href="https://www.spericorn.com/privacy-policy.html"
            className="link privacy"
            target="_blank"
          >
            Privacy Policy
          </a>
          <a
            href="https://spericorn.com/"
            className="link privacy"
            target="_blank"
          >
            Copyright@Spericorn2025
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
