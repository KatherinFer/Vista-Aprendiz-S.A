//import React from 'react'
import './Main.css';

const Main = () => {
  return (

    <main className='main-content'>

      <div className="glass-box login-box01">
        <h2>Comprobante de Ingreso</h2>
      </div>

      <div className="glass-box contenedordetitulo02">

        <form>
          <div className="user-box">
            <input type="text" name='element' className='entrada01' required/>
            <label> Elemento </label>
          </div>

          <div className="user-box">
            <input type="date" name='date' required/>
            <label> Fecha </label>
          </div>

          <div className="user-box">
            <input type="time" name='time' required/>
            <label> Hora </label>
          </div>

          <div className="user-box">
            <input type="text" name='accesory' required/>
            <label> Accesorio adicional </label>
          </div>

          <div className="user-box">
            <input type="text" name='owner' required/>
            <label> Propietario </label>
          </div>

          <div className="user-box">
            <input type="text" name='registrar' required/>
            <label> Administrador que registra </label>
          </div>
        </form>

        <div className='aviso'>
          <h1 className="resaltado"> ¡Aviso! </h1>
          <p> El Centro de Comercio y Servicios no se hace responsable por el daño o pérdida de los equipos o elementos ajenos ingresados a la institución. </p>

          <form>
            <button type='submit' className='btn-glow fw-bold'> Enviar </button>
          </form>
      </div>

      </div>

      

    </main>
  )
}

export default Main
