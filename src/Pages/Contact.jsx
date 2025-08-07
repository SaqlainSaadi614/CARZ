import React, { useState } from 'react';
import './contact.css';
import Hero from '../components/Hero/Hero';
import Background from '../components/Background/Background';

const ContactHeroData = { text1: '' };

const Contact = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim() === '') {
      setMessage('Please enter a valid email.');
      return;
    }

    window.location.href = `mailto:fsdevelopers67@gmail.com?subject=New Subscription&body=Please add ${encodeURIComponent(email)} to the newsletter list.`;

    setMessage('Subscribed! Please check your email client to confirm.');
    setEmail('');
  };

  return (
    <>
    <br />
    <div className="contact-page">
      <Background />
      <div className="info">
        <div className="company-contact-info">
          <h2>Contact Information</h2>
          <div className="infoData">
          <p><span className="label">Email:</span><span className="value">info@carz.com</span></p>
          <p><span className="label">Address:</span><span className="value">1234 C Main Boulevard,Block CC,Phase 6,DHA Lahore,Punjab,Pakistan.</span></p>
          <p><span className="label">Phone:</span><span className="value">0300-0000000</span></p>

        </div>
      </div>
      
      <div className="contact-form-container">
        <h2>Get in Touch</h2>
        <form onSubmit={handleSubscribe} noValidate className="contact-form">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="email-input"
          />
          <button type="submit" className="subscribe-btn">Subscribe</button>
        </form>
        {message && (
          <p className={message.startsWith('Subscribed') ? 'success-msg' : 'error-msg'}>
            {message}
          </p>
        )}
        </div>
      </div>
    </div>
    <br /><br />
    </>
  );
};

export default Contact;
