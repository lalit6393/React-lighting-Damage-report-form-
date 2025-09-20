import React from 'react';

const Sidebar = () => {
    return (
        <div className="bg-secondary text-white-50 min-vh-100 flex-shrink-0 w-250 d-none d-md-flex flex-column">
            <nav id="sidebar-menu" className="d-flex flex-column">
                <ul className="nav flex-column">
                    <li className='nav-item mb-2 bg-dark py-1 px-2'>
                        <a className="logo logo-dark d-flex align-items-center justify-content-center" href="#">
                            <span className="logo-sm d-block d-md-none">
                                <img
                                    src="http://159.89.166.20/lightning_report/assets/images/sample-icon.png"
                                    alt="Logo Small"
                                    style={{ maxWidth: '50px' }}
                                />
                            </span>
                            <span className="logo-lg d-none d-md-block">
                                <img
                                    src="http://159.89.166.20/lightning_report/assets/images/sample-icon.png"
                                    alt="Logo Large"
                                    style={{ maxWidth: '70px' }}
                                />
                            </span>
                        </a>
                    </li>
                    <li className="nav-item mb-2 px-2">
                        <span className="text-uppercase fw-bold">Menu</span>
                    </li>

                    <li className="nav-item px-2">
                        <a className="nav-link d-flex align-items-center" href="#">
                            <i className="mdi mdi-apps me-2 text-white-50"></i>
                            <span className='text-nowrap text-white-50'>Lightning Report</span>
                        </a>
                    </li>
                </ul>
            </nav>
            <div style={{ flex: '1 1 auto' }}></div>
        </div>
    );
};

export default Sidebar;
