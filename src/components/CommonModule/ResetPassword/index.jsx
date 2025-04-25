import React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup'; // Importing yup
import { yupResolver } from '@hookform/resolvers/yup'; // Importing yup resolver
import userStore from '../../../store/userReducer';
import { useParams } from 'react-router-dom';

// Define Yup validation schema
const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
      'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character'
    )
    .matches(/^\S*$/, 'Password cannot contain spaces'), // Ensure no spaces in password
  confirmPassword: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('password'), null], 'Passwords must match'),
});

const ResetPassword = () => {
  const { ResetPassword } = userStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(resetPasswordSchema), // Using yup resolver for form validation
  });

  const params = useParams();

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
            <img
              className="form-logo"
              src="/public/img/logo-dark.svg"
              alt="logo"
            />
          </div>
          <div className="form-title">Reset password?</div>
          <div className="loginDesc">New Password</div>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Password Field */}
            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="/public/img/icon-lock.svg" alt="password" />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="New Password"
                {...register('password')}
              />
            </div>
            {errors.password && (
              <span className="text-danger">{errors.password.message}</span>
            )}

            {/* Confirm Password Field */}
            <div className="loginDesc">Confirm Password</div>

            <div className="inp-wrp">
              <span className="inp_ico">
                <img src="/public/img/icon-lock.svg" alt="confirm password" />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm Password"
                {...register('confirmPassword')}
              />
            </div>
            {errors.confirmPassword && (
              <span className="text-danger">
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
          </form>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
