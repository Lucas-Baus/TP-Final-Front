// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
// Eliminada la línea: import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/camisetas">Camisetas</Link></li>
          <li><Link to="/jugadores">Jugadores</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;