import { useEffect, useState } from 'react';
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import { enlaceWhatsApp } from '../data/config.js';
import enlacesMenu from '../data/navLinks.js';
import './Navbar.css';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState('inicio');

  // Resalta en el menú la sección que se está viendo.
  useEffect(() => {
    const secciones = enlacesMenu
      .map((enlace) => document.getElementById(enlace.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setSeccionActiva(entrada.target.id);
        });
      },
      // Se considera "activa" la sección que cruza la franja central de la pantalla.
      { rootMargin: '-45% 0px -50% 0px' }
    );

    secciones.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Cierra el menú con la tecla Escape.
  useEffect(() => {
    const alPresionar = (e) => {
      if (e.key === 'Escape') setMenuAbierto(false);
    };
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, []);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Menú principal">
        <a href="#inicio" className="navbar__logo" onClick={cerrarMenu}>
          <span className="navbar__logo-icon" aria-hidden="true">
            🫓
          </span>
          Arepas Las Delicias
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          {menuAbierto ? <FaTimes /> : <FaBars />}
        </button>

        <div id="menu-principal" className={`navbar__menu ${menuAbierto ? 'is-open' : ''}`}>
          <ul className="navbar__links">
            {enlacesMenu.map((enlace) => (
              <li key={enlace.id}>
                <a
                  href={`#${enlace.id}`}
                  className={`navbar__link ${seccionActiva === enlace.id ? 'is-active' : ''}`}
                  aria-current={seccionActiva === enlace.id ? 'true' : undefined}
                  onClick={cerrarMenu}
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp navbar__cta"
            onClick={cerrarMenu}
          >
            <FaWhatsapp aria-hidden="true" /> Pedir por WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
}
