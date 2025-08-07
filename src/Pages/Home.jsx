// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import Background from '../components/Background/Background';
import Hero from '../components/Hero/Hero';

const HeroData = [
  { text1: 'Dive into', text2: 'What You Love' },
  { text1: 'Drive Your Passion ', text2: 'with Carz' },
  { text1: 'Give in to', text2: 'Your Passions' },
];

const Home = () => {
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((c) => (c === HeroData.length - 1 ? 0 : c + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Hero
        setPlayStatus={setPlayStatus}
        HeroData={HeroData[heroCount]}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
      />
    </>
  );
};

export default Home;
