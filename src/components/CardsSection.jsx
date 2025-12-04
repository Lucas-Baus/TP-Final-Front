// src/components/CardsSection.jsx
import React from 'react';
import Card from './Card';
// Eliminada la línea: import '../styles/CardsSection.css';

// Importa todas las imágenes estáticamente
import Boston from '/src/assets/Boston.jpg';
import Chicago from '/src/assets/Chicago.Home.jpg';
import GoldenState from '/src/assets/GoldenStateHome.jpg';
import Lakers from '/src/assets/Lakers.Doncic.jpg';

// Datos de las camisetas
const products = [
  { id: 1, title: 'Camiseta Boston Celtics', price: '$120.000', img: Boston },
  { id: 2, title: 'Camiseta Chicago Bulls', price: '$120.000', img: Chicago },
  { id: 3, title: 'Camiseta Warriors', price: '$120.000', img: GoldenState },
  { id: 4, title: 'Camiseta Lakers', price: '$120.000', img: Lakers },
];

const CardsSection = () => {
  return (
    <section id="Camisetas">
      <h1>CAMISETAS</h1>
      {/* Las clases y IDs como #container deben existir en global.css */}
      <div id="container"> 
        {products.map(product => (
          <Card 
            key={product.id}
            imgSrc={product.img}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
};

export default CardsSection;