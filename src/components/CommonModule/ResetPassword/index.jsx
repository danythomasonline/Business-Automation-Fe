import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import userStore from '../../../store/userReducer';
import { useLocation, useParams } from 'react-router-dom';

// Define Zod validation schema .
const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .nonempty('Password is required')
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
        'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
      .refine((value) => !/\s/.test(value), 'Password cannot contain spaces'), // Ensure no spaces in password
    confirmPassword: z
      .string()
      .nonempty('Confirm Password is required')
      .refine((value, ctx) => value === ctx.parent.password, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
      }),
  })
  .required();

const ResetPassword = () => {
  const { ResetPassword } = userStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });
  console.log('errors', errors);

  const params = useParams();
  const location = useLocation();
  console.log('location', location);
  console.log('params', params);

  const onSubmit = (data) => {
    // Pass password directly from the form data
    ResetPassword({ token: params?.id, password: data.password });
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
        <div className="form-area login forget">
          <div className="logo">
            <img className="form-logo" src="img/logo-dark.svg" alt="logo" />
          </div>
          <div className="form-title">Reset password?</div>
          <div className="loginDesc">New Password</div>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Password Field */}
            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="img/icon-lock.svg" alt="password" />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="New Password"
                {...register('password')}
              />
            </div>
            {errors.password && (
              <span className="error-msg">{errors.password.message}</span>
            )}

            {/* Confirm Password Field */}
            <div className="loginDesc">Confirm Password</div>

            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="img/icon-lock.svg" alt="confirm password" />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                {...register('confirmPassword')}
              />
            </div>
            {errors.confirmPassword && (
              <span className="error-msg">
                {errors.confirmPassword.message}
              </span>
            )}

            <div className="inp-wrp reset-flx">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => reset()}
              >
                RESET
              </button>
              <button className="btn btn-primary btn-login" type="submit">
                SUBMIT
              </button>
            </div>

            {/* <a href="#" className="backtologin">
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
            </a> */}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
