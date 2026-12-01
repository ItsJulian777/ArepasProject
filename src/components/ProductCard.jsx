import { FaWhatsapp } from 'react-icons/fa';
import { enlaceWhatsApp, formatearPrecio } from '../data/config.js';
import './ProductCard.css';

// Tarjeta de un producto: imagen, nombre, descripción, precio y botón de pedido.
export default function ProductCard({ producto }) {
  const { nombre, descripcion, precio, imagen, alt } = producto;

  // Mensaje prellenado: "Hola, quiero pedir una arepa de queso"
  const mensaje = `Hola, quiero pedir una ${nombre.toLowerCase()}`;

  return (
    <article className="product-card reveal">
      <img className="product-card__img" src={imagen} alt={alt} loading="lazy" />
      <div className="product-card__body">
        <h3 className="product-card__name">{nombre}</h3>
        <p className="product-card__desc">{descripcion}</p>
        <p className="product-card__price">
          {formatearPrecio(precio)} <span>COP</span>
        </p>
        <a
          href={enlaceWhatsApp(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--whatsapp btn--block"
          aria-label={`Pedir ${nombre.toLowerCase()} por WhatsApp`}
        >
          <FaWhatsapp aria-hidden="true" /> Pedir por WhatsApp
        </a>
      </div>
    </article>
  );
}
