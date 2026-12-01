import { FaArrowDown, FaGraduationCap } from 'react-icons/fa';
import heroImg from '../assets/images/hero.jpg';
import './Hero.css';

// Sección 1: Inicio
export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="titulo-inicio">
      <img
        className="hero__img"
        src={heroImg}
        alt="Varias arepas asándose sobre una plancha caliente"
        fetchPriority="high"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content container">
        <p className="hero__badge">
          <FaGraduationCap aria-hidden="true" /> Proyecto académico – Emprendimiento ficticio
        </p>
        <h1 id="titulo-inicio" className="hero__title">
          AREPAS LAS DELICIAS
        </h1>
        <p className="hero__subtitle">¡El sabor que alegra tu día!</p>
        <p className="hero__text">
          En Arepas Las Delicias encontrarás deliciosas arepas rellenas, preparadas con
          ingredientes frescos, mucho sabor y el toque tradicional colombiano. Tenemos diferentes
          opciones para todos los gustos, ideales para disfrutar en cualquier momento del día.
        </p>
        <p className="hero__phrase">¡Ven y descubre tu arepa favorita!</p>
        <a href="#productos" className="btn btn--secondary hero__btn">
          CONOCE NUESTRO MENÚ <FaArrowDown aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
