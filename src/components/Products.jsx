import { FaCalendarCheck } from 'react-icons/fa';
import products from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import './Products.css';

// Sección 3: Productos y servicios
export default function Products() {
  // Al pedir una cotización, avisamos al formulario para que
  // seleccione "Encargo para evento" automáticamente.
  const solicitarCotizacion = () => {
    window.dispatchEvent(new CustomEvent('seleccionar-tipo', { detail: 'Encargo para evento' }));
  };

  return (
    <section id="productos" className="section section--alt" aria-labelledby="titulo-productos">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__eyebrow">Productos y servicios</span>
          <h2 id="titulo-productos" className="section__title">
            Nuestro menú
          </h2>
          <p className="section__lead">
            Arepas rellenas, doradas y hechas al momento. ¡Elige tu favorita!
          </p>
        </header>

        {/* La cuadrícula se genera con map() desde data/products.js */}
        <div className="products__grid">
          {products.map((producto) => (
            <ProductCard key={producto.id} producto={producto} />
          ))}
        </div>

        <div className="card products__service reveal">
          <span className="icon-circle" aria-hidden="true">
            <FaCalendarCheck />
          </span>
          <div className="products__service-text">
            <h3>Encargos para reuniones y eventos</h3>
            <p>También preparamos arepas con diferentes acompañamientos.</p>
          </div>
          <a href="#formulario" className="btn btn--primary" onClick={solicitarCotizacion}>
            Solicitar cotización
          </a>
        </div>

        <p className="nota products__nota">
          Los precios pueden variar según la temporada y la disponibilidad de ingredientes.
        </p>
      </div>
    </section>
  );
}
