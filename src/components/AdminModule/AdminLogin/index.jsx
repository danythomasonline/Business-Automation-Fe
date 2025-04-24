import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import loginStore from '../../../store/loginReducer';
import toastStore from '../../../store/toastReducer';
import '../../../styles/admin-styles/scss/common.scss';
import '../../../styles/admin-styles/scss/login.scss';
const AdminLogin = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const { loginAction, loginLoading } = loginStore();
    const { setError } = toastStore();

    const loginWithGoogle = useGoogleLogin({
        onSuccess: async (response) => {
            try {
                const { access_token } = response;
                const data = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
                    headers: {
                        Authorization: `Bearer ${access_token}`,
                    },
                });
                if (data) {
                    loginAction({
                        token: access_token,
                        tokenType: 'Bearer',
                        sso_type: 'google',
                        user_type: '1',
                    });
                }
            } catch (error) {
                console.log(error);
                setError('Something went wrong. Please contact support.');
            }
        },
    });

    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = (data) => {
        loginAction({ ...data, user_type: '1' });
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
                            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor
                            invidunt.
                        </div>
                    </div>
                </div>
            </div>
            <div className="inner-blks">
                <div className="form-area login">
                    <div className="logo">
                        <img className="form-logo" src="/img/logo-dark.svg" alt="logo" />
                    </div>
                    <div className="form-title">Login</div>
                    <div className="loginDesc">
                        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt.
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="inp-wrp">
                            <span className="inp_ico">
                                <img src="/img/icon-mail.svg" alt="usr name" />
                            </span>
                            <input
                                {...register('email', {
                                    required: 'Please enter your email',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Please enter a valid email address',
                                    },
                                })}
                                type="text"
                                placeholder="Email"
                                className="form-control username"
                            />
                            {errors?.email?.message && (
                                <span className="error-txt form-error">{errors?.email?.message}</span>
                            )}
                        </div>

                        <div className="inp-wrp mb-3">
                            <span className="inp_ico">
                                <img src="/img/icon-lock.svg" alt="pw" />
                            </span>
                            <input
                                {...register('password', {
                                    required: 'Please enter your password',
                                    validate: (value) => !/\s/.test(value) || 'Password cannot contain spaces',
                                })}
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                className="form-control passw"
                                onKeyDown={(e) => {
                                    if (e.key === ' ') {
                                        e.preventDefault();
                                    }
                                }}
                            />
                            {/* <button className="eye-icon">
                <img src="/img/eye.svg" alt="" />
              </button> */}
                            <button
                                type="button"
                                className="eye-icon show"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <img src="/img/eye.svg" alt="" />
                            </button>
                            {errors?.password?.message && (
                                <span className="error-txt form-error">{errors?.password?.message}</span>
                            )}
                        </div>
                        <Link to="/forgot-password" className="forgotpw">
                            Forgot Password?
                        </Link>

                        <div className="inp-wrp">
                            <button type="submit" className="btn btn-primary btn-login">
                                {loginLoading ? (
                                    <>
                                        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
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
                                    'LOGIN'
                                )}
                            </button>
                        </div>

                        <div className="inp-wrp mb-0">
                            <button className="btn btn-outline  btn-login" type="button" onClick={loginWithGoogle}>
                                <span className="pe-2">
                                    <img src="/img/google-logo.png" alt="" />
                                </span>
                                <span>LOGIN WITH GOOGLE</span>
                            </button>
                        </div>

                        <span className="error-txt login-form-error"></span>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AdminLogin;
