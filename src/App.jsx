// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importa los componentes
import Navbar from './components/Navbar';
import Home from './components/Home';
import CardsSection from './components/CardsSection';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      {/* Navbar y Footer fuera del Routes para que se muestren en todas las páginas */}
      <Navbar /> 
      <main>
        <Routes>
          {/* Ruta principal */}
          <Route path="/" element={<Home />} />
          {/* Rutas de las secciones */}
          <Route path="/camisetas" element={<CardsSection />} />
          <Route path="/jugadores" element={<Gallery />} />
          <Route path="/contacto" element={<Contact />} />
          {/* Opcional: Ruta para el caso de página no encontrada */}
          {/* <Route path="*" element={<h1>404 - Página no encontrada</h1>} /> */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;