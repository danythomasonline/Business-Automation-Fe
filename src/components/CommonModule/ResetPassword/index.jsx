import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import userStore from '../../../store/userReducer';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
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
    <div className="outer-wrp">
      <div className="island-wrp reset-pwd">
          <div className="content-in-wrp">
            <div className="title-sec">Reset Password</div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="form-wrp">
              {/* <div className="desc-sec">Please enter your password</div> */}
              <div className="inner-container">
                <div className="content-in-wrp">
              <div className="form-area">
                <div className="input-area">
                  {/* Password */}
                  <div className="inp-grp">
                    <div className="icon-blk">
                      <img src="/img/pswd-icon.svg" alt="" />
                    </div>
                    <input
                      type={passwordVisible ? 'text' : 'password'}
                      className={`form-contrl ${
                        errors.password ? 'error-border' : ''
                      }`}
                      placeholder="Password"
                      {...register('password')}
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
                  <div className="inp-grp">
                    <div className="icon-blk">
                      <img src="/img/pswd-icon.svg" alt="" />
                    </div>
                    <input
                      type={confirmPasswordVisible ? 'text' : 'password'}
                      className={`form-contrl ${
                        errors.confirmPassword ? 'error-border' : ''
                      }`}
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
                      <span className="error">
                        {errors.confirmPassword.message}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              </div>
</div>
              {/* Buttons */}
              <div className="content-in-wrp">
              <div className="btn-wrp forgot">
                <button
                  type="button"
                  className="btn btn-outlined"
                  onClick={() => reset()}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={resetLoading}
                >
                  {resetLoading ? <Loader /> : 'Submit'}
                </button>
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

export default ResetPassword;
