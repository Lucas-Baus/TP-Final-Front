// src/components/Contact.jsx
import React, { useState } from 'react';
// Eliminada la línea: import '../styles/Contact.css';

const Contact = () => {
  // 1. Manejo de estados
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    comentario: '',
    acepto_terminos: false,
  });

  // 2. Manejo de cambios
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // 3. Manejo del submit
  const handleSubmit = (e) => {
    e.preventDefault(); 
    console.log('Formulario Enviado:', formData); 
    alert("Formulario enviado (revisa la consola para ver los datos).");
  };

  // 4. Manejo del reset
  const handleReset = (e) => {
    e.preventDefault(); 
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      comentario: '',
      acepto_terminos: false,
    });
    console.log('Formulario Reseteado');
  };

  return (
    <section id="Contacto">
      <h1>CONTACTO</h1>
      {/* La clase .Formulario debe existir en global.css */}
      <div className="Formulario"> 
        <form onSubmit={handleSubmit}>

          <div>
            <label htmlFor="nombre">Nombre Completo:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email">Correo Electrónico:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="telefono">Teléfono:</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              pattern="[0-9]{9,}"
              placeholder="Ej: 987654321"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="comentario">Comentario:</label>
            <textarea
              id="comentario"
              name="comentario"
              rows="4"
              value={formData.comentario}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="acepto_terminos"
              name="acepto_terminos"
              checked={formData.acepto_terminos}
              onChange={handleChange}
              required
            />
            <label htmlFor="acepto_terminos">Acepto los términos y condiciones</label>
          </div>

          <div className="buttons">
            <button type="submit">Enviar Formulario</button>
            <button type="button" onClick={handleReset}>Resetear Campos</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;