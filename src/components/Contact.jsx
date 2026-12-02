import { FaInstagram, FaFacebookF, FaWhatsapp, FaClock } from 'react-icons/fa';
import config, { enlaceWhatsApp } from '../data/config.js';
import ContactForm from './ContactForm.jsx';
import './Contact.css';

// Sección 5: Contacto (formulario + redes)
export default function Contact() {
  // Datos de contacto que se muestran con su ícono.
  const datos = [
    { id: 'instagram', icono: FaInstagram, etiqueta: 'Instagram', valor: config.instagramUsuario },
    { id: 'facebook', icono: FaFacebookF, etiqueta: 'Facebook', valor: config.facebookNombre },
    { id: 'whatsapp', icono: FaWhatsapp, etiqueta: 'WhatsApp', valor: `${config.whatsappVisible} (número de ejemplo)` },
    { id: 'horario', icono: FaClock, etiqueta: 'Horario', valor: config.horario },
  ];

  return (
    <section id="contacto" className="section section--alt" aria-labelledby="titulo-contacto">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__eyebrow">Contacto</span>
          <h2 id="titulo-contacto" className="section__title">
            ¡Estamos para atenderte!
          </h2>
          <p className="section__lead">
            ¿Tienes antojo de una deliciosa arepa? Contáctanos y conoce nuestros productos.
          </p>
        </header>

        <div className="contact__grid">
          <div className="reveal">
            <ContactForm />
          </div>

          <div className="card contact__info reveal">
            <h3 className="contact__info-title">Encuéntranos</h3>
            <ul className="contact__list">
              {datos.map(({ id, icono: Icono, etiqueta, valor }) => (
                <li key={id} className="contact__item">
                  <span className="icon-circle" aria-hidden="true">
                    <Icono />
                  </span>
                  <div>
                    <strong>{etiqueta}</strong>
                    <span>{valor}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact__buttons">
              <a
                href={config.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <FaInstagram aria-hidden="true" /> Instagram
              </a>
              <a
                href={config.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <FaFacebookF aria-hidden="true" /> Facebook
              </a>
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <p className="contact__thanks reveal">
          Gracias por visitar nuestra página. ¡Será un gusto atenderte!
        </p>
      </div>
    </section>
  );
}
