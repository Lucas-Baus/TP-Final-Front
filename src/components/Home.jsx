// src/components/Home.jsx
import React from 'react';
// Eliminada la línea: import '../styles/Home.css';
import HomeImage from '/src/assets/HOME.png';   

const Home = () => {
  return (
    <section id="Inicio">
      <h1>Basketball Store</h1>
      <img src={HomeImage} alt="Basketball Store Home" height="500px" />
    </section>
  );
};

export default Home;