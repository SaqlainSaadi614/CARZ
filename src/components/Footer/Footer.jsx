// src/components/Footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-top">
      <div className="logo">CARZ</div>
      <ul className="footer-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </div>
    <div className="footer-bottom">
     CARZ &copy; {new Date().getFullYear()} | All rights reserved.
    </div>
  </footer>
);

export default Footer;
