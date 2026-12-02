import { FaWhatsapp } from 'react-icons/fa';
import { enlaceWhatsApp } from '../data/config.js';
import './WhatsAppButton.css';

// Botón flotante de WhatsApp, visible en toda la página.
export default function WhatsAppButton() {
  return (
    <a
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Pedir por WhatsApp"
      title="Pedir por WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
