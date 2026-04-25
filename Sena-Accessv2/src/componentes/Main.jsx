import React from 'react'
import './Main.css';

const Main = () => {
  return (
    
    <main className="main-content">
      <div class="glass-box login-box01">
        <h2>Generar reporte</h2>
      </div>

      <div className="glass-box contenedordetitulo02">

        <form>

            <div className="user-box">
                <input type="text" name="username" required/>
                <label>Usuario</label>
            </div>

            <div className="user-box">
                <input type="date" name="date" required/>
                <label>Fecha</label>
            </div>

            <div className="user-box">
                <input type="time" name="time" required/>
                <label>Hora</label>
            </div>

            <div className="user-box">
                <input type="text" name="subject" required/>
                <label>Asunto</label>
            </div>

            <div className="user-box">
                <input type="text" name="description" required/>
                <label>Descripción</label>
            </div>

        </form>

        <form>
            <button type='submit' className='btn-glow fw-bold'>ENVIAR</button>
        </form>

      </div>


    </main>

  )
}

export default Main
