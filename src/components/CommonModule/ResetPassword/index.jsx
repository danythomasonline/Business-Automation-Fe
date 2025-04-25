import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import userStore from '../../../store/userReducer';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../../../Common/Loader';

const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .matches(/^\S*$/, 'Password cannot contain spaces'),

  confirmPassword: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('password'), null], 'Passwords must match'),
});

const ResetPassword = () => {
  const { ResetPassword, resetLoading } = userStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
  });

  const params = useParams();

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);
  const toggleConfirmPasswordVisibility = () =>
    setConfirmPasswordVisible(!confirmPasswordVisible);

  const navigate = useNavigate();

  const onSubmit = (data) => {
    ResetPassword({ token: params?.id, password: data.password }, () => {
      navigate('/login');
    });
  };

  return (
    <section className="login-wrp">
      <div className="inner-blks bg-left">
        <div className="inner-wrp">
          <div className="desc-area">
            <div className="title">
              Lorem Ipsum
              <br /> Simply Dummy Text
            </div>
            <div className="txt-blk">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt.
            </div>
          </div>
        </div>
      </div>
      <div className="inner-blks">
        <div className="form-area login reset">
          <div className="logo">
            <img className="form-logo" src="/img/logo-dark.svg" alt="logo" />
          </div>
          <div className="form-title">Reset password?</div>
          <div className="loginDesc">New Password</div>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Password Field */}
            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="/img/icon-lock.svg" alt="pw" />
              </span>
              <input
                type={passwordVisible ? 'text' : 'password'}
                className="form-control"
                placeholder="New Password"
                {...register('password')}
              />
              <button
                type="button"
                className="eye-icon show"
                onClick={togglePasswordVisibility}
              >
                <img
                  src={
                    passwordVisible ? '/img/eye-icon-cross.svg' : '/img/eye.svg'
                  }
                  alt=""
                />
              </button>
              {errors.password && (
                <span className="error-txt form-error">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="loginDesc">Confirm Password</div>

            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="/img/icon-lock.svg" alt="pw" />
              </span>
              <input
                type={confirmPasswordVisible ? 'text' : 'password'}
                className="form-control"
                placeholder="Confirm Password"
                {...register('confirmPassword')}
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
                <span className="error-txt form-error">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            <div className="inp-wrp reset-flx">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => reset()}
              >
                RESET
              </button>
              <button
                className="btn btn-primary btn-login"
                type="submit"
                disabled={resetLoading}
              >
                {resetLoading ? <Loader /> : 'SUBMIT'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
