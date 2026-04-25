import React from 'react'
import './Funciones.css';

const Funciones = () => {
  return (

    <div className='funciones hidden' id='funciones'>
      <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png" className='logousuario' alt="Usuario" />
      <br />
      <h5 className='fw-bold'>Laura Medina</h5>
      <br />
      <h5 className='fw-bold'><i>Aprendiz</i></h5>
      <br />
      <h5> ✏️ Editar perfil </h5>
      <br />
      <h5> 🔔 Notificaciones </h5>
      <br />
      <h5> ⚙️ Configuración</h5>
      <br />
      <br />
      <a className='fw-bold'>Cerrar Sesión</a>
    </div>
    
  )
}

export default Funciones
