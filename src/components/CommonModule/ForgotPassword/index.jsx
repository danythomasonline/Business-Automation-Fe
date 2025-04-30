import React, { useState } from 'react';
import userStore from '../../../store/userReducer';
import '../../../styles/user-styles/scss/signin.scss';
import Loader from '../../../Common/Loader';
import { NavLink } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const { forgotPassword, fgtLoading } = userStore();

  const validateEmail = (value) => {
    if (!value) {
      return 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      return 'Enter a valid email address.';
    }
    return '';
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setError(validateEmail(value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    forgotPassword({ email });
  };

  return (
    <div className="outer-wrp">
      <div className="island-wrp forget-pwd">
        
          <div className="content-in-wrp">
            <div className="title-sec">Forgot Password</div>
            <div className="desc-sec">Enter your email address</div>
            </div>
            <form onSubmit={handleSubmit} className="form-wrp">
            <div className="inner-container">
            <div className="content-in-wrp">
              <div className="form-area">
                <div className="input-area">
                  <div className="inp-grp">
                    <div className="icon-blk">
                      <img src="./img/mail-icon.svg" alt="email icon" />
                    </div>
                    <input
                      type="text"
                      className={`form-contrl ${error ? 'error-border' : ''}`}
                      placeholder="Email"
                      value={email}
                      onChange={handleEmailChange}
                    />
                    {error && <span className="error">{error}</span>}
                  </div>
                </div>
              </div>
              </div>
            </div>
            <div className="content-in-wrp">
              <div className="btn-wrp forgot">
                <button
                  type="button"
                  className="btn btn-outlined"
                  onClick={() => {
                    setEmail('');
                    setError('');
                  }}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={fgtLoading}
                >
                  {fgtLoading ? <Loader /> : 'Submit'}
                </button>
              </div>

              <div className="back-link-wrp">
                <NavLink to="/login" className="link backtologin">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-chevron-left"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
                      />
                    </svg>
                  </span>
                  Back to Login
                </NavLink>
              </div>
              </div>
            </form>


        <div className="privacy-wrp">
          <NavLink to="http://" className="link privacy">
            Privacy Policy
          </NavLink>
          <NavLink to="https://spericorn.com/" className="link privacy">
            Copyright@Spericorn2025
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
