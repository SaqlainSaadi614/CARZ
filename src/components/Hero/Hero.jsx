// src/components/Hero/Hero.jsx
import React from 'react';
import './hero.css';
import { Link } from 'react-router-dom';
import arrow_btn from '../../assets/arrow_btn.png';

const Hero = ({ HeroData, setHeroCount, heroCount }) => {
  return (
   <>
   <br /><br /><br />
   <div className="hero">
      <div className="hero_text">
        <p>{HeroData.text1}</p>
        <p>{HeroData.text2}</p>
      </div>

      <div className="explore">
        <Link to="/explore" className="explore-link">
          <p>Explore more</p>
          <img src={arrow_btn} alt="arrow" />
        </Link>
      </div>
      
    </div>
    <br /><br /><br />
   </>
    
  );
};

export default Hero;
