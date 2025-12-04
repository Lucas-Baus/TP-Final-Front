// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';




const Footer = () => {
  return (
    <footer>
      <div className="columnas">
        <ul className="footernav">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/camisetas">Camisetas</Link></li>
          <li><Link to="/jugadores">Jugadores</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </div>

      <div className="columnas contacto-footer">
        <p>
          <a href="https://wa.me/5491123456789?text=¡Hola!">
           +5491123456789
          </a>
        </p>
        <p>
          <a href="mailto:basketball_store@gmail.com">
           basketball_store@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;