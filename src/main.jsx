// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// 1. Importa Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// 2. Importa tus estilos globales
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);