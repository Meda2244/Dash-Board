import React from 'react';

function Footer() {
  return (
    <footer className="bg-info text-white text-center py-4 mt-5">
      <div className="container">
        <p className="mb-0">© 2025 User Cards App. All rights reserved.</p>
        <div className="mt-2">
          <a href="#" className="text-white me-3">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="#" className="text-white">
            <i className="bi bi-instagram"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
