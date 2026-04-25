//import React from 'react'
import './Header.css';

const Header = () => {
  return (
    <header className="barra-superior">

      <div className='img01'>
        <img src="https://www.sena.edu.co/Style%20Library/alayout/images/logoSena.png?rev=40" alt="Logo SENA"/>
      </div>
      <nav className="menu-superior">
        <a href="acceso.html" className="fw-bold">Registro de Acceso</a>
        <a href="novedades.html" className="fw-bold">Reporte de Novedades</a>
        <a href="reportes.html" className="fw-bold">Reporte de Instructor</a>
      </nav>

      <button className="perfil" id="perfil">

        <div>
          <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"  alt="Perfil"/>

        </div>
        <span>Laura Medina</span>

      </button>
    </header>
  )
}

export default Header
