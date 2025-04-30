import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import userStore from '../../../store/userReducer';
import { NavLink, useNavigate } from 'react-router-dom';
import Loader from '../../../Common/Loader';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import toastStore from '../../../store/toastReducer';

const schema = yup.object().shape({
  firstName: yup.string().trim().required('First Name is required'),

  lastName: yup.string().trim().required('Last Name is required'),

  email: yup
    .string()
    .trim()
    .matches(/^\S+@\S+\.\S+$/, 'Invalid email format (no spaces allowed)')
    .required('Email is required'),

  password: yup
    .string()
    .trim()
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
      'Password must have at least 1 uppercase letter, lowercase , and number '
    )
    .matches(/^\S*$/, 'Password cannot contain spaces')
    .required('Password is required'),

  confirmPassword: yup
    .string()
    .trim()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm Password is required'),

  terms: yup.boolean().oneOf([true], 'You must accept Terms & Privacy Policy'),
});

// Helper Functions
const preventSpace = (e) => {
  if (e.key === ' ') {
    e.preventDefault();
  }
};

const preventLeadingSpace = (e) => {
  const value = e.target.value;
  if (e.key === ' ' && value.length === 0) {
    e.preventDefault();
  }
};

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const { setError } = toastStore();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);
  const toggleConfirmPasswordVisibility = () =>
    setConfirmPasswordVisible(!confirmPasswordVisible);

  const { signUp, signUpLoading } = userStore();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const apiData = { ...data, phone_number: '' };
    delete apiData.confirmPassword;
    delete apiData.terms;

    signUp(apiData);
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
          signUp({ token: access_token, sso_type: 'google' }, () =>
            navigate('/login')
          );
        }
      } catch (error) {
        console.log(error);
        setError('Something went wrong. Please contact support.');
      }
    },
  });

  const loginWithLinkedIn = () => {
    const clientId = import.meta.env.VITE_APP_CLIENT_ID;
    const redirectUri = 'http://localhost:5173/linkedin-popup?sign_up=true'; // this needs to exist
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
        signUp({ token: code, sso_type: 'linkedIn' }, () => navigate('/login'));
      } else {
        setError('Something went wrong. Please contact support.');
      }

      window.removeEventListener('message', handleMessage);
      popup?.close();
    };

    window.addEventListener('message', handleMessage);
  };

  return (
    <div className="outer-wrp">
      <div className="island-wrp signup">
        <div className="content-in-wrp">
          <div className="title-sec">Sign up Your Account</div>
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
                      <img src="./img/user-icon.svg" alt="" />
                    </div>
                    <input
                      type="text"
                      className="form-contrl"
                      placeholder="First Name"
                      {...register('firstName')}
                      onKeyDown={preventLeadingSpace}
                    />
                    {errors.firstName && (
                      <span className="error">{errors.firstName.message}</span>
                    )}
                  </div>
                  {/* Last Name */}
                  <div className="inp-grp">
                    <div className="icon-blk">
                      <img src="./img/user-icon.svg" alt="" />
                    </div>
                    <input
                      type="text"
                      className="form-contrl"
                      placeholder="Last Name"
                      {...register('lastName')}
                      onKeyDown={preventLeadingSpace}
                    />

                    {errors.lastName && (
                      <span className="error">{errors.lastName.message}</span>
                    )}
                  </div>
                  {/* Email */}
                  <div className="inp-grp full">
                    <div className="icon-blk">
                      <img src="./img/mail-icon.svg" alt="" />
                    </div>
                    <input
                      type="text"
                      className="form-contrl"
                      placeholder="Enter Your Email"
                      {...register('email')}
                      onKeyDown={preventSpace}
                    />
                    {errors.email && (
                      <span className="error">{errors.email.message}</span>
                    )}
                  </div>
                  {/* Password */}
                  <div className="inp-grp pwd">
                    <div className="icon-blk">
                      <img src="./img/pswd-icon.svg" alt="" />
                    </div>
                    <input
                      type={passwordVisible ? 'text' : 'password'}
                      className="form-contrl"
                      placeholder="Password"
                      {...register('password')}
                      onKeyDown={preventSpace}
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
                    {errors.password && (
                      <span className="error">{errors.password.message}</span>
                    )}
                  </div>
                  {/* Confirm Password */}
                  <div className="inp-grp pwd">
                    <div className="icon-blk">
                      <img src="./img/pswd-icon.svg" alt="" />
                    </div>
                    <input
                      type={confirmPasswordVisible ? 'text' : 'password'}
                      className="form-contrl"
                      placeholder="Confirm Password"
                      {...register('confirmPassword')}
                      onKeyDown={preventSpace}
                    />
                    <button
                      type="button"
                      className="eye-icon show"
                      onClick={toggleConfirmPasswordVisibility}
                    >
                      <img
                        src={
                          confirmPasswordVisible
                            ? '/img/eye-icon-cross.svg'
                            : '/img/eye.svg'
                        }
                        alt=""
                      />
                    </button>
                    {errors.confirmPassword && (
                      <span className="error">
                        {errors.confirmPassword.message}
                      </span>
                    )}
                  </div>
                  {/* Terms Checkbox */}
                  <div className="accept-row">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexCheckDefault"
                        {...register('terms')}
                      />
                      <label
                        className={`form-check-label ${
                          errors.terms ? 'text-danger' : ''
                        }`}
                        // className="form-check-label"
                        htmlFor="flexCheckDefault"
                      >
                        I agree to all Terms, Privacy Policy
                      </label>
                    </div>
                    {errors.terms && (
                      <span className="error">{errors.terms.message}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Submit Button */}
          <div className="content-in-wrp">
            <div className="btn-wrp">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={signUpLoading}
              >
                {signUpLoading ? <Loader /> : '   Sign up'}
              </button>
            </div>

            {/* Footer Links */}
            <div className="acc-blk">
              Don’t have an account?{' '}
              <NavLink className="link" to="/login">
                {' '}
                Log in
              </NavLink>
            </div>

            {/* <div className="or-blk">
              <span className="txt">Or</span>
            </div> */}

            {/* <div className="sco-wrp">
              <NavLink to="" className="soc-link" onClick={loginWithGoogle}>
                <img src="/img/soc-1.svg" alt="" />
              </NavLink>
              <a href="#" className="soc-link">
                <img src="./img/soc-2.svg" alt="" />
              </a>
              <a href="#" className="soc-link">
                <img src="./img/soc-3.svg" alt="" />
              </a>
              <NavLink to="" className="soc-link" onClick={loginWithLinkedIn}>
                <img src="./img/soc-4.svg" alt="" />
              </NavLink>
            </div> */}
          </div>
        </form>
        <div className="privacy-wrp">
          <NavLink
            to="https://www.spericorn.com/privacy-policy.html"
            className="link privacy"
            target="_blank"
          >
            Privacy Policy
          </NavLink>
          <NavLink
            to="https://spericorn.com/"
            className="link privacy"
            target="_blank"
          >
            Copyright@Spericorn2025
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
