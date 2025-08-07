// src/pages/About.jsx
import React from 'react';
import './about.css';
import Background from '../components/Background/Background';


const About = () => {
  return (
    <>
    <br /><br /><br /><br />
    <div>
        <Background/>
      <div className='about'>
        <h2>About Us</h2>
        <p>
          <strong>CARZ </strong>is a leading car listing website in Pakistan that showcases the latest cars from top manufacturers and verified dealers. It offers up-to-date listings, detailed car information, and a smooth browsing experience for buyers, enthusiasts, and dealerships. Carz aims to simplify car discovery by focusing exclusively on the Pakistani market with trusted, accurate, and user-friendly services.
        </p>
      </div>
    </div>
    <br /><br /><br /><br /><br /><br />
    </>
  );
};

export default About;
