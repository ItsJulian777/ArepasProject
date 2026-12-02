import { useState } from 'react';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import config, { enlaceWhatsApp } from '../data/config.js';
import imageCredits, { tipoImagenes, textosCreditos } from '../data/imageCredits.js';
import enlacesMenu from '../data/navLinks.js';
import './Footer.css';

export default function Footer() {
  const [verCreditos, setVerCreditos] = useState(false);

  const redes = [
    { id: 'instagram', icono: FaInstagram, nombre: 'Instagram', url: config.instagram },
    { id: 'facebook', icono: FaFacebookF, nombre: 'Facebook', url: config.facebook },
    { id: 'whatsapp', icono: FaWhatsapp, nombre: 'WhatsApp', url: enlaceWhatsApp() },
  ];

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">{config.nombre}</p>
          <p className="footer__slogan">{config.eslogan}</p>
        </div>

        <nav aria-label="Enlaces rápidos">
          <h2 className="footer__heading">Enlaces rápidos</h2>
          <ul className="footer__links">
            {enlacesMenu.map((enlace) => (
              <li key={enlace.id}>
                <a href={`#${enlace.id}`}>{enlace.texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__heading">Síguenos</h2>
          <ul className="footer__social">
            {redes.map(({ id, icono: Icono, nombre, url }) => (
              <li key={id}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${nombre} de Arepas Las Delicias (se abre en una pestaña nueva)`}
                >
                  <Icono aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        {/* Créditos de imágenes: línea pequeña con botón para ver el detalle */}
        <p className="footer__credits">
          {textosCreditos[tipoImagenes]}.{' '}
          <button
            type="button"
            className="footer__credits-btn"
            aria-expanded={verCreditos}
            aria-controls="lista-creditos"
            onClick={() => setVerCreditos((v) => !v)}
          >
            {verCreditos ? 'Ocultar créditos' : 'Ver créditos'}
          </button>
        </p>

        {verCreditos && (
          <ul id="lista-creditos" className="footer__credits-list">
            {imageCredits.map((credito) => (
              <li key={credito.archivo}>
                <strong>{credito.archivo}</strong>: {credito.autor} – {credito.fuente}
                {credito.enlace && (
                  <>
                    {' '}
                    (
                    <a href={credito.enlace} target="_blank" rel="noopener noreferrer">
                      ver original
                    </a>
                    )
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        <p className="footer__copy">
          © 2026 Arepas Las Delicias – Proyecto académico. Emprendimiento ficticio sin fines
          comerciales.
        </p>
      </div>
    </footer>
  );
}
