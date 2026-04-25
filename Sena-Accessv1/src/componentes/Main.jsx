import React from 'react'
import './Main.css';

const Body = () => {
  return (

    <main className='main-content'>

      <div className='glass-box login-box01'>
        <h2>Registro de Acceso</h2>
      </div>

      <div className="glass-box registro-container">

        <div className='tabla-header'>
          <span>Nombre y Apellido</span>
          <span>Fecha de Ingreso</span>
          <span>Hora</span>
          <span>Ficha</span>
        </div>

        <div className="tabla-fila">
          <span>
            Laura Medina <br />
            <small>Aprendiz</small>
          </span>
          <span>29/07/2025</span>
          <span>12:45 P.M.</span>
          <span>3142101</span>
        </div>

        <div className="tabla-fila">
          <span>
            Laura Medina <br />
            <small>Aprendiz</small>
          </span>
          <span>29/07/2025</span>
          <span>12:45 P.M.</span>
          <span>3142101</span>
        </div>

        <div className="tabla-fila">
          <span>
            Laura Medina <br />
            <small>Aprendiz</small>
          </span>
          <span>29/07/2025</span>
          <span>12:45 P.M.</span>
          <span>3142101</span>
        </div>

        <div className="tabla-fila">
          <span>
            Laura Medina <br />
            <small>Aprendiz</small>
          </span>
          <span>29/07/2025</span>
          <span>12:45 P.M.</span>
          <span>3142101</span>
        </div>

      </div>

    </main>

  )
}

export default Body
