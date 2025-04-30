import React, { useRef, useState } from 'react';
import Slider from 'react-slick';

// Landing page styles
import '../../../styles/landing-page-styles/scss/common.scss';
import '../../../styles/landing-page-styles/scss/header.scss';
import '../../../styles/landing-page-styles/scss/home.scss';

// Slick Carousel styles
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import useCustomScrollbar from './setupScrollbar';
import {
  Accordion,
  AccordionBody,
  AccordionCollapse,
  AccordionHeader,
  AccordionItem,
} from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import { Contactus } from './contactUs';

const LandingPage = () => {
  const containerRef = useRef(null);
  const a = useCustomScrollbar();
  const [menu, setMenu] = useState(false);

  return (
    <>
      <div className="header-wrap">
        <div className="container custom-container">
          <div className="row row-align">
            <div className="col-md-4 col-6">
              <figure className="logo">
                <img src="img/logo.svg" alt="" />
              </figure>
            </div>
            <div className="col-md-8 col-6 col-align">
              <nav className="menu-wrap navbar navbar-expand-lg">
                <div className="navbar navbar-expand-lg">
                  <div
                    className={`navbar-collapse ${menu ? 'show' : 'collapse'}`}
                    id="navbarSupportedContent"
                  >
                    <ul>
                      <li className="active">
                        <a href="#">Home</a>
                      </li>
                      <li>
                        <a href="#contact">Contact us</a>
                      </li>
                      <li className="button-li">
                        <div className="button-wrap">
                          <NavLink to="signup" className="btn btn-trans">
                            <span>Sign Up</span>
                          </NavLink>
                          <NavLink to="login" className="btn btn-blue-grad">
                            <span>Login</span>
                          </NavLink>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </nav>

              <div className="button-wrap">
                <NavLink to="signup" className="btn btn-trans">
                  <span>Sign Up</span>
                </NavLink>
                <NavLink to="login" className="btn btn-blue-grad">
                  <span>Login</span>
                </NavLink>
              </div>

              <button
                className="navbar-toggler collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
                onClick={() => setMenu(!menu)}
              >
                {/* <!-- <img src="img/menu.svg" alt="" className="img"/>  */}
                <span className="icon-bar top-bar"></span>
                <span className="icon-bar middle-bar"></span>
                <span className="icon-bar bottom-bar"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="home-banner">
        <img src="img/tag1.svg" alt="" className="tag1" />
        <img src="img/tag1-mob.svg" alt="" className="tag1 mob" />

        <div className="container custom-container">
          <div className="content-wrap">
            <h1 className="title">
              We create fast, responsive, and secure websites that match your
              brand and grow with your business.
            </h1>
            <p className="des large">
              Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
              augue nec tincidunt molestie, massa nunc varius arcu.
            </p>

            <div className="btn-ani-wrap">
              <div className="btn-ani">
                <div className="btn-single">
                  <NavLink to="login">Get Started Free</NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src="img/tag2.svg" alt="" className="tag2" />
        <img src="img/tag2-mob.svg" alt="" className="tag2 mob" />
      </section>

      <div className="home-content-wrap">
        <section className="about-wrap">
          <div className="about-position-wrap">
            <div className="container custom-container">
              <div className="title-head-wrap">
                <div className="tag">About us</div>
                <h2 className="sub-title">Building site, end-to end.</h2>
              </div>

              <div className="custom-scroller-wrap">
                <div className="left-wrap">
                  <div ref={containerRef} className="content demo-y">
                    <ul className="scroll-listing">
                      <li className="active">
                        <div className="list-content-wrap">
                          <div className="scroll-title">Website Builder</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>

                      <li>
                        <div className="list-content-wrap">
                          <div className="scroll-title">AI Chat bot</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>

                      <li>
                        <div className="list-content-wrap">
                          <div className="scroll-title">Connected Aps</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>

                      <li>
                        <div className="list-content-wrap">
                          <div className="scroll-title">Connected Aps</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>

                      <li>
                        <div className="list-content-wrap">
                          <div className="scroll-title">Connected Aps</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>

                      <li>
                        <div className="list-content-wrap">
                          <div className="scroll-title">Connected Aps</div>
                          <div className="scroll-para">
                            Dora AI helps determine the subject and style of
                            your site.
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="btn-ani-wrap">
                    <div className="btn-ani">
                      <div className="btn-single">
                        <NavLink to="login">Get Started Free</NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="right-wrap">
                  <ul>
                    <li className="active">
                      <img src="img/about-img.png" alt="" />
                    </li>
                    <li>
                      <img src="img/about-img.png" alt="" />
                    </li>
                    <li>
                      <img src="img/about-img.png" alt="" />
                    </li>
                    <li>
                      <img src="img/about-img.png" alt="" />
                    </li>
                    <li>
                      <img src="img/about-img.png" alt="" />
                    </li>
                    <li>
                      <img src="img/about-img.png" alt="" />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="key-feature-wrap">
          <div className="key-feature-content-wrap">
            <div className="container custom-container">
              <div className="title-head-wrap">
                <div className="tag">Key Features</div>
                <h2 className="sub-title">
                  The first AI that trulytruly understands websites.
                </h2>
                <p className="des medium">
                  Donec a eros justo. Fusce egestas tristique ultrices. Nam
                  tempor, augue nec tincidunt molestie, massa nunc varius arcu.
                </p>
              </div>
            </div>

            <Slider
              className="feature-slider"
              {...{
                infinite: false,
                slidesToShow: 3,
                slidesToScroll: 1,
                arrow: false,
                dots: true,
                responsive: [
                  {
                    breakpoint: 1481,
                    settings: {
                      slidesToShow: 3,
                      dots: true,
                    },
                  },
                  {
                    breakpoint: 991,
                    settings: {
                      slidesToShow: 2,
                    },
                  },
                  {
                    breakpoint: 579,
                    settings: {
                      slidesToShow: 1,
                    },
                  },
                ],
              }}
            >
              <div>
                <figure className="img">
                  <img src="img/feature-img-1.png" alt="" />
                </figure>
              </div>
              <div>
                <figure className="img">
                  <img src="img/feature-img-1.png" alt="" />
                </figure>
              </div>
              <div>
                <figure className="img">
                  <img src="img/feature-img-1.png" alt="" />
                </figure>
              </div>
              <div>
                <figure className="img">
                  <img src="img/feature-img-1.png" alt="" />
                </figure>
              </div>
              <div>
                <figure className="img">
                  <img src="img/feature-img-2.png" alt="" />
                </figure>
              </div>
              <div>
                <figure className="img">
                  <img src="img/feature-img-3.png" alt="" />
                </figure>
              </div>
            </Slider>

            <div className="btn-ani-wrap">
              <div className="btn-ani">
                <div className="btn-single">
                  <NavLink to="login">Get Started Free</NavLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-wrap">
          <div className="faq-position-wrap">
            <div className="container custom-container">
              <div className="head-col-wrap">
                <div className="title-head-wrap">
                  <div className="tag">FAQ</div>
                  <h2 className="sub-title">
                    Got questions?
                    <br /> Join the community.
                  </h2>
                </div>

                <div className="para">
                  <p className="des medium">
                    Donec a eros justo. Fusce egestas tristique ultrices. Nam
                    tempor, augue nec tincidunt molestie, massa nunc varius
                    arcu.
                  </p>
                </div>
              </div>

              <Accordion defaultActiveKey="0">
                <AccordionItem eventKey="0">
                  <AccordionHeader>
                    How do I activate Spericorn AI?
                  </AccordionHeader>
                  <AccordionBody>
                    <p className="des small">
                      Ut sodales, ex sit amet consectetur accumsan, nibh ex
                      sollicitudin metus, volutpat lacinia arcu nibh vel ante.
                      Proin dapibus dui eget justo tincidunt eleifend. Mauris
                      porta elementum est. Nullam euismod quis libero sed
                      convallis. Vestibulum fringilla felis nec turpis aliquam
                      auctor a a lectus. Etiam porttitor at eros vitae posuere.
                      Suspendisse nec mollis dolor, vel cursus leo. Integer
                      vitae sem vitae leo pretium porta. In consequat magna
                      purus, iaculis rhoncus velit imperdiet sit amet.
                    </p>
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem eventKey="1">
                  <AccordionHeader>
                    How is Dora AI different from other AI tools?
                  </AccordionHeader>
                  <AccordionBody>
                    <p className="des small">
                      Ut sodales, ex sit amet consectetur accumsan, nibh ex
                      sollicitudin metus, volutpat lacinia arcu nibh vel ante.
                      Proin dapibus dui eget justo tincidunt eleifend. Mauris
                      porta elementum est. Nullam euismod quis libero sed
                      convallis. Vestibulum fringilla felis nec turpis aliquam
                      auctor a a lectus. Etiam porttitor at eros vitae posuere.
                      Suspendisse nec mollis dolor, vel cursus leo. Integer
                      vitae sem vitae leo pretium porta. In consequat magna
                      purus, iaculis rhoncus velit imperdiet sit amet.
                    </p>
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem eventKey="2">
                  <AccordionHeader>
                    How do I activate Spericorn AI?
                  </AccordionHeader>
                  <AccordionBody>
                    <p className="des small">
                      Ut sodales, ex sit amet consectetur accumsan, nibh ex
                      sollicitudin metus, volutpat lacinia arcu nibh vel ante.
                      Proin dapibus dui eget justo tincidunt eleifend. Mauris
                      porta elementum est. Nullam euismod quis libero sed
                      convallis. Vestibulum fringilla felis nec turpis aliquam
                      auctor a a lectus. Etiam porttitor at eros vitae posuere.
                      Suspendisse nec mollis dolor, vel cursus leo. Integer
                      vitae sem vitae leo pretium porta. In consequat magna
                      purus, iaculis rhoncus velit imperdiet sit amet.
                    </p>
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem eventKey="3">
                  <AccordionHeader>
                    How much usage is included with my Dora AI plan
                  </AccordionHeader>
                  <AccordionBody>
                    <p className="des small">
                      Ut sodales, ex sit amet consectetur accumsan, nibh ex
                      sollicitudin metus, volutpat lacinia arcu nibh vel ante.
                      Proin dapibus dui eget justo tincidunt eleifend. Mauris
                      porta elementum est. Nullam euismod quis libero sed
                      convallis. Vestibulum fringilla felis nec turpis aliquam
                      auctor a a lectus. Etiam porttitor at eros vitae posuere.
                      Suspendisse nec mollis dolor, vel cursus leo. Integer
                      vitae sem vitae leo pretium porta. In consequat magna
                      purus, iaculis rhoncus velit imperdiet sit amet.
                    </p>
                  </AccordionBody>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        <section className="get-started-wrap">
          <div className="get-position-wrap">
            <div className="container">
              <div className="title-head-wrap" id="contact">
                <div className="tag">Get Started</div>
                <h2 className="sub-title">
                  Get in touch with us. <br />
                  We're here to assist you.
                </h2>
              </div>

              <ul className="listing">
                <li>
                  <a href="">
                    <img src="img/fb.svg" alt="" />
                  </a>
                </li>
                <li>
                  <a href="">
                    <img src="img/insta.svg" alt="" />
                  </a>
                </li>
                <li>
                  <a href="">
                    <img src="img/tw.svg" alt="" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* <section className="contact-wrap">
          <div className="contact-position-wrap">
            <div className="container custom-container">
              <div className="row">
                <div className="col-md-4">
                  <div className="input-wrap">
                    <input
                      type="text"
                      name=""
                      id=""
                      placeholder="Your Name"
                      className="txt"
                    />
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="input-wrap">
                    <input
                      type="text"
                      name=""
                      id=""
                      placeholder="Email Address"
                      className="txt"
                    />
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="input-wrap">
                    <input
                      type="text"
                      name=""
                      id=""
                      placeholder="Phone Number (optional)"
                      className="txt"
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div className="input-wrap">
                    <input
                      type="text"
                      name=""
                      id=""
                      placeholder="Subject"
                      className="txt"
                    />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-12">
                  <div className="input-wrap">
                    <textarea
                      name=""
                      id=""
                      placeholder="Description"
                      className="txtarea"
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-12">
                  <div className="button-wrap">
                    <a href="#" className="btn btn-blue-grad">
                      <span>Send</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}
        <Contactus />

        <section className="footer-wrap">
          <div className="contact-position-wrap">
            <div className="container custom-container">
              <div className="row">
                <div className="col-lg-4 col-md-12">
                  <div className="logo-content">
                    <img src="img/logo.svg" alt="" className="img" />
                    <p className="des small">
                      Our Discord community and staff are here to help! Your
                      feedback will help Dora AI improve in future versions.
                    </p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="menu-wrap">
                    <h6 className="menu-title">Explore</h6>
                    <ul className="menu-list">
                      <li>
                        <a href="">About us </a>
                      </li>
                      <li>
                        <a href="">Key Features</a>
                      </li>
                      <li>
                        <a href="">FAQ</a>
                      </li>
                      <li>
                        <a href="#contact">Contact Form</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6">
                  <div className="menu-wrap">
                    <h6 className="menu-title">Company</h6>
                    <ul className="menu-list">
                      <li>
                        <a href="">Terms & Conditions </a>
                      </li>
                      <li>
                        <a
                          href="https://spericorn.com/privacy-policy.html"
                          target="_blank"
                        >
                          Privacy
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4">
                  <ul className="social-list">
                    <li>
                      <a
                        href="https://www.facebook.com/spericorntechnology/"
                        target="_blank"
                      >
                        <img src="img/fb.svg" alt="" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/spericorntechnology/"
                        target="_blank"
                      >
                        <img src="img/insta.svg" alt="" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.twitter.com/spericorn/"
                        target="_blank"
                      >
                        <img src="img/tw.svg" alt="" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="row copy-right">
                <div className="col-md-12">
                  <p>Spericorn Ltd © 2025. All Rights Reserved</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LandingPage;
