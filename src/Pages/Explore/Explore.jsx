// src/pages/Explore.jsx
import React from 'react';
import Background from '../../components/Background/Background';
import arrow_btn from '../../assets/arrow_btn.png';
import './explore.css'; // Adjust path if needed

const newCars = [
  {
    name: 'BYD Shark 6',
    img: 'public/images/byd-car.jpg',
    price: 'PKR 19,950,000',
    url: 'https://www.pakwheels.com/new-cars/byd/shark',
  },
  {
    name: 'Kia Sorento 2025',
    img: 'public/images/kia.jpg',
    price: 'PKR 13,900,000 – 16,700,000',
    url: 'https://www.pakwheels.com/new-cars/kia/sorento',
  },
  {
    name: 'Hyundai Tucson Facelift',
    img: 'public/images/hundai.jpg',
    price: 'PKR 11,200,000 – 12,200,000',
    url: 'https://www.pakwheels.com/new-cars/hyundai/tucson',
  },
  {
    name: 'Isuzu D-Max 2025',
    img: 'public/images/isuzu.jpg',
    price: 'PKR 10,800,000 – 13,400,000',
    url: 'https://www.pakwheels.com/new-cars/isuzu/d-max',
  },
  {
    name: 'BAW Brumby',
    img: 'public/images/baw.jpg',
    price: 'PKR 3,600,000',
    url: 'https://www.pakwheels.com/new-cars/baw/brumby',
  },
  {
    name: 'Inverex Xio',
    img: 'public/Images/Inverex.jpg',
    price: 'PKR 3,500,000 – 5,200,000',
    url: 'https://www.pakwheels.com/new-cars/inverex/xio',
  },
  {
    name: 'Toyota Corolla Cross Hybrid',
    img: 'public/images/toyota.jpg',
    price: 'PKR 9,400,000',
    url: 'https://www.pakwheels.com/new-cars/toyota/corolla-cross',
  },
  {
    name: 'Jetour X70 Plus',
    img: 'public/images/jetour.jpg',
    price: 'PKR 8,000,000 – 9,000,000',
    url: 'https://www.pakwheels.com/new-cars/jetour/x70-plus',
  },
];

const Explore = () => (
  <div className="explore-container">
    <Background />
    <h1>Recently Launched Cars in Pakistan</h1>

    <section className="cards-grid">
      {newCars.map((car, idx) => (
        <article className="car-card" key={idx}>
          <img src={car.img} alt={`Image of ${car.name}`} className="car-image" />
          <h2 className="car-name">{car.name}</h2>
          <p className="car-price">{car.price}</p>
          <a
            href={car.url}
            target="_blank"
            rel="noopener noreferrer"
            className="car-link"
          >
            View on PakWheels
          </a>
        </article>
      ))}
    </section>

    <div className="explore">
      <a
        href="https://www.pakwheels.com/new-cars/"
        target="_blank"
        rel="noopener noreferrer"
        className="explore-link">
          <span className="sr-only">Explore more cars</span>
        <img src={arrow_btn} alt="Explore more cars" className="arrow-btn" />
        
      </a>
    </div>
  </div>
);

export default Explore;
