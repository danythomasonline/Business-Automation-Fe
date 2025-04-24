import React, { useState } from 'react';
import userStore from '../../../store/userReducer';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const { forgotPassword } = userStore();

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
                <div className="form-area login forget">
                    <div className="logo">
                        <img className="form-logo" src="img/logo-dark.svg" alt="logo" />
                    </div>
                    <div className="form-title">Forgot password?</div>
                    <div className="loginDesc">Enter your email address</div>
                    <form onSubmit={handleSubmit}>
                        <div className="inp-wrp">
                            <span className="inp_ico">
                                <img src="img/icon-mail.svg" alt="usr name" />
                            </span>
                            <input
                                type="text"
                                className="form-control username"
                                placeholder="Email"
                                value={email}
                                onChange={handleEmailChange}
                            />
                        </div>
                        {error && <span className="error-msg">{error}</span>}
                        <div className="inp-wrp reset-flx">
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => {
                                    setEmail('');
                                    setError('');
                                }}
                            >
                                RESET
                            </button>
                            <button
                                className="btn btn-primary btn-login"
                                type="submit"
                                // onSubmit={(e) => handleSubmit(e)}
                            >
                                SUBMIT
                            </button>
                        </div>

                        <a href="#" className="backtologin">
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
                        </a>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ForgotPassword;
