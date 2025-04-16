import React from 'react';
import '../../styles/css/login.css';
const Login = () => {
  return (
    <section class="login-wrp">
      <div class="inner-blks bg-left">
        <div class="inner-wrp">
          <div class="desc-area">
            <div class="title">
              Lorem Ipsum
              <br /> Simply Dummy Text
            </div>
            <div class="txt-blk">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt.
            </div>
          </div>
        </div>
      </div>
      <div class="inner-blks">
        <div class="form-area login">
          <div class="logo">
            <img class="form-logo" src="img/logo-dark.svg" alt="logo" />
          </div>
          <div class="form-title">Login</div>
          <div class="loginDesc">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt.
          </div>
          <form action="">
            <div class="inp-wrp">
              <span class="inp_ico">
                <img src="img/icon-mail.svg" alt="usr name" />
              </span>
              <input
                type="text"
                class="form-control username"
                placeholder="User name"
              />
            </div>

            <div class="inp-wrp mb-3">
              <span class="inp_ico">
                <img src="img/icon-lock.svg" alt="pw" />
              </span>
              <input
                type="text"
                class="form-control passw"
                placeholder="Password"
              />
              <button class="eye-icon">
                <img src="img/eye.svg" alt="" />
              </button>
              <button class="eye-icon show">
                <img src="img/eye.svg" alt="" />
              </button>
              {/* <!-- <span class="error-txt form-error">Invalid</span> --> */}
            </div>
            <a href="#" class="forgotpw">
              Forgot Password ?
            </a>

            <div class="inp-wrp">
              <button class="btn btn-primary btn-login">LOGIN</button>
            </div>

            <div class="inp-wrp mb-0">
              <button class="btn btn-outline  btn-login">
                <span class="pe-2">
                  <img src="img/google-logo.png" alt="" />
                </span>
                <span>LOGIN WITH GOOGLE</span>
              </button>
            </div>

            {/* <!-- <span class="error-txt login-form-error">Invalid</span> --> */}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
