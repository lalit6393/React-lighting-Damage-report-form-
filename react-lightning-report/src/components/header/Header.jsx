import React from 'react';

const Header = ({setToken, setOpenSideBar}) => {

    const logout = () => {
        sessionStorage.removeItem('token');
        setToken(null);
    }

    return (
        <header id="page-topbar" className="bg-white shadow-sm position-sticky top-0 w-100" style={{ zIndex: 1050 }}>
            <div className="navbar-header d-flex align-items-center justify-content-between px-3">
                <div className="d-flex align-items-center">
                    {/* hamburger menu */}
                    <button 
                    type="button" 
                    className="btn btn-sm px-3 fs-5 header-item" 
                    id="vertical-menu-btn" 
                    aria-label="Toggle Menu"
                    onClick={() => setOpenSideBar(prev => !prev)}
                    >
                        <i className="fa fa-fw fa-bars"></i>
                    </button>

                    <button type="button" className="btn btn-sm px-3 fs-5 header-item ms-2" aria-label="Assam Logo Button">
                        <a href="#" onClick={e => e.preventDefault()} className="assamLogo d-inline-block">
                            <img
                                src="http://159.89.166.20/lightning_report/assets/images/sample-icon.png"
                                alt="Assam Logo"
                                style={{ maxHeight: '46px' }}
                            />
                        </a>
                    </button>
                </div>

                <div className="d-sm-flex align-items-center overflow-hidden d-none">
                    <a href="#" onClick={e => e.preventDefault()} className="NHMLogo d-inline-block">
                        <img
                            src="http://159.89.166.20/lightning_report/assets/images/header.png"
                            alt="NHM Logo"
                            style={{ maxHeight: '46px' }}
                        />
                    </a>
                </div>

                <div className="d-flex align-items-center">
                    {/* Search Dropdown (mobile only) */}
                    <div className="dropdown d-lg-none ms-2">
                        <button
                            type="button"
                            className="btn header-item noti-icon"
                            id="page-header-search-dropdown"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="Search"
                        >
                            <i className="mdi mdi-magnify"></i>
                        </button>
                        <div className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0" aria-labelledby="page-header-search-dropdown">
                            <form className="p-3">
                                <div className="input-group">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search ..."
                                        aria-label="Search"
                                    />
                                    <button className="btn btn-primary" type="submit">
                                        <i className="mdi mdi-magnify"></i>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Fullscreen Button */}
                    <div className="d-none d-lg-inline-block ms-2">
                        <button
                            type="button"
                            className="btn header-item noti-icon"
                            data-bs-toggle="fullscreen"
                            aria-label="Toggle Fullscreen"
                        >
                            <i className="bx bx-fullscreen"></i>
                        </button>
                    </div>

                    {/* Notifications Dropdown */}
                    <div className="dropdown ms-2">
                        <button
                            type="button"
                            className="btn header-item noti-icon position-relative"
                            id="page-header-notifications-dropdown"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="Notifications"
                        >
                            <i className="bx bx-bell bx-tada"></i>
                            <span className="badge bg-danger rounded-pill position-absolute translate-middle p-1" style={{top:'20%', left:'90%'}}>0</span>
                        </button>
                        <ul
                            className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0"
                            aria-labelledby="page-header-notifications-dropdown"
                            style={{ minWidth: '300px' }}
                        >
                            <li className="p-3 border-bottom">
                                <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="mb-0">Notifications</h6>
                                    <a className="small" href="#">
                                        View All
                                    </a>
                                </div>
                            </li>
                            <li style={{ maxHeight: '230px', overflowY: 'auto' }}>
                                <div className="text-center py-3">
                                    <span>Nothing to show...</span>
                                </div>
                            </li>
                            <li className="border-top p-2 text-center">
                                <a
                                    className="btn btn-sm btn-link font-size-14 w-100"
                                    href="#"
                                >
                                    <i className="mdi mdi-arrow-right-circle me-1"></i> View More...
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* User Profile Dropdown */}
                    <div className="dropdown ms-2">
                        <button
                            type="button"
                            className="btn header-item d-flex align-items-center"
                            id="page-header-user-dropdown"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label="User menu"
                        >
                            <img
                                className="rounded-circle header-profile-user"
                                src="http://159.89.166.20/lightning_report/assets/images/sample-icon.png"
                                alt="Header Avatar"
                                style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                            />
                            <span className="d-none d-xl-inline-block ms-2">Admin</span>
                            <i className="mdi mdi-chevron-down d-none d-xl-inline-block ms-1"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="page-header-user-dropdown">
                            <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                    <i className="bx bx-user fs-5 me-2"></i> Profile
                                </a>
                            </li>
                            <li>
                                <a className="dropdown-item d-flex align-items-center" href="#">
                                    <i className="bx bx-wrench fs-5 me-2"></i> Password
                                </a>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <a className="dropdown-item text-danger d-flex align-items-center" 
                                href="#"
                                onClick={logout}
                                >
                                    <i className="bx bx-power-off fs-5 me-2 text-danger"></i> Logout
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
