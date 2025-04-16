import React from 'react';
import '../../styles/user-styles/css/common.css';
import '../../styles/user-styles/css/header.css';
import '../../styles/user-styles/css/footer.css';
import '../../styles/user-styles/css/forms.css';
import '../../styles/user-styles/css/signin.css';
import { useForm } from 'react-hook-form';
import loginStore from '../../store/loginReducer';

const UserLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { loginAction, loginLoading } = loginStore();

  const onSubmit = (data) => {
    loginAction(data);
  };
  return (
    <div className="outer-wrp">
      <div className="island-wrp">
        <div className="inner-container">
          <div className="title-sec">Login to Your Account</div>
          <div className="desc-sec">
            Donec dictum tristique porta. Etiam convallis lorem lobortis nulla
            molestie, nec tincidunt ex ullamcorper. Quisque ultrices lobortis
            elit sed
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="form-wrp">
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
                <div className="inp-grp">
                  <div className="icon-blk">
                    <img src="/img/mail-icon.svg" alt="" />
                  </div>
                  <input
                    {...register('password', {
                      required: 'Please enter your password',
                      validate: (value) =>
                        !/\s/.test(value) || 'Password cannot contain spaces',
                    })}
                    type={'password'}
                    className="form-contrl"
                    placeholder="Enter Your Password"
                    onKeyDown={(e) => {
                      if (e.key === ' ') {
                        e.preventDefault();
                      }
                    }}
                  />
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
                    <label className="form-check-label" for="flexCheckDefault">
                      Remember me
                    </label>
                  </div>
                  <a className="link" href="#">
                    Forgot Password?
                  </a>
                </div>
              </div>
            </div>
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
              Don’t have an account? <a href="#"> Sign up</a>
            </div>
            <div className="or-blk">
              <span className="txt">Or</span>
            </div>
            <div className="sco-wrp">
              <a href="#" className="soc-link">
                <img src="/img/soc-1.svg" alt="" />
              </a>
              <a href="#" className="soc-link">
                <img src="/img/soc-2.svg" alt="" />
              </a>
              <a href="#" className="soc-link">
                <img src="/img/soc-3.svg" alt="" />
              </a>
              <a href="#" className="soc-link">
                <img src="/img/soc-4.svg" alt="" />
              </a>
            </div>
          </form>
        </div>
        <div className="privacy-wrp">
          <a href="http://" className="link privacy">
            Privacy Policy
          </a>
          <a href="http://" className="link privacy">
            Copyright@Spericorn2025
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
