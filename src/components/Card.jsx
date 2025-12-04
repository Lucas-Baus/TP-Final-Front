// src/components/Card.jsx
import React from 'react';
import PropTypes from 'prop-types'; 
// No hay importación de CSS aquí

const Card = ({ imgSrc, title, price }) => {
  return (
    <div className="card" style={{ width: '18rem', margin: '15px' }}>
      <img src={imgSrc} className="card-img-top" alt={title} width="200px" />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{price}</p>
        <a href="#" className="btn btn-primary">COMPRAR</a>
      </div>
    </div>
  );
};

Card.propTypes = {
  imgSrc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
};

export default Card;