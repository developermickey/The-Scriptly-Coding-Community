import React from 'react';

const Header = () => {
    return (
        <div
            id="header"
            className="fixed-top bg-accent-transparent py-0 px-5"
            style={{ zIndex: 9999 }}
        >
            <nav className="navbar navbar-expand-xl">
                <div className="container-fluid ps-3">
                    <div className="logo-container">
                        <a className="navbar-brand" href="#">
                            <img src="https://html.rometheme.net/recode/image/logo.png" alt="Logo" className="img-fluid" />
                        </a>
                    </div>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <i className="fa-solid fa-bars-staggered accent-color-2"></i>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-xl-4 ps-xl-5 me-auto mb-2 mb-xl-0 gap-1">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="index.html">
                                    Home
                                </a>
                            </li>

                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    About
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="about.html">About</a></li>
                                    <li><a className="dropdown-item" href="service.html">Career Support</a></li>
                                    <li><a className="dropdown-item" href="faq.html">FAQs</a></li>
                                    <li><a className="dropdown-item" href="404.html">404 Error</a></li>
                                </ul>
                            </li>

                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Bootcamp
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="bootcamp.html">Bootcamps</a></li>
                                    <li><a className="dropdown-item" href="bootcamp_detail.html">Bootcamp Details</a></li>
                                </ul>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" aria-current="page" href="mentor.html">Mentors</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" aria-current="page" href="pricing_plan.html">Pricing</a>
                            </li>

                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Blog
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="blog.html">Last Article</a></li>
                                    <li><a className="dropdown-item" href="single_blog.html">Single Post</a></li>
                                </ul>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" aria-current="page" href="contact.html">Contact</a>
                            </li>
                        </ul>

                        <div
                            className="mb-xl-0 mb-3 d-flex flex-xl-row flex-column gap-3 w-max-content ps-xl-3"
                            style={{ justifySelf: 'center' }}
                        >
                            <a href="#" className="btn btn-accent accent d-flex flex-row gap-2 justify-content-center">
                                <span>Sign Up</span>
                            </a>
                            <a href="#" className="btn btn-accent d-flex flex-row gap-2 justify-content-center">
                                <span>Login</span>
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Header;
