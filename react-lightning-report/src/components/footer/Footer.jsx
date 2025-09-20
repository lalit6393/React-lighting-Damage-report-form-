import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer bg-dark text-light py-3">
      <div className="container-fluid">
        <div className="row">
          <p className='m-0'>@2025, All right reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
