// src/components/Gallery.jsx
import React from 'react';
// Eliminada la línea: import '../styles/Gallery.css';

// Importa todas las imágenes de jugadores
import Edwards from '/src/assets/ANTONHY EDWARDS.jpg';
import Brunson from '/src/assets/JALEN BRONSON.jpg';
import Harden from '/src/assets/JAMES HARDEN.jpg';
import LeBron from '/src/assets/LEBRON JAMES.jpg';
import Ginobili from '/src/assets/MANU GINOBILLI.jpg';
import Doncic from '/src/assets/LUKA DONCIC.jpg';
import Curry from '/src/assets/STEPHEN CURRY.jpg';

const players = [
    { name: 'ANTONHY EDWARDS', img: Edwards, id: 1 },
    { name: 'JALEN BRUNSON', img: Brunson, id: 2 },
    { name: 'JAMES HARDEN', img: Harden, id: 3 },
    { name: 'LEBRON JAMES', img: LeBron, id: 4 },
    { name: 'MANU GINOBILLI', img: Ginobili, id: 5 },
    { name: 'LUKA DONCIC', img: Doncic, id: 6 },
    { name: 'STEPH CURRY', img: Curry, id: 7 },
];

const Gallery = () => {
  return (
    <section id="Jugadores">
      <h1>JUGADORES</h1>
      {/* Las clases y IDs como #players-container deben existir en global.css */}
      <div id="players-container"> 
        {players.map(player => (
          <div key={player.id} className="player-card">
            <img src={player.img} alt={player.name} width="200px" height="250px" />
            <h4>{player.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;