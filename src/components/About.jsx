import { FaBullseye, FaEye } from 'react-icons/fa';
import nosotrosImg from '../assets/images/nosotros.jpg';
import './About.css';

// Sección 2: Quiénes somos (propósito e historia)
export default function About() {
  return (
    <section id="nosotros" className="section about" aria-labelledby="titulo-nosotros">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__eyebrow">Quiénes somos</span>
          <h2 id="titulo-nosotros" className="section__title">
            Nuestra historia
          </h2>
        </header>

        <div className="about__grid">
          <div className="about__text reveal">
            <p>
              Arepas Las Delicias es un proyecto de emprendimiento gastronómico que nace con la
              idea de ofrecer arepas rellenas deliciosas, frescas y económicas.
            </p>
            <p>
              Nos inspiramos en la tradición de la comida colombiana y en el gusto de las personas
              por disfrutar alimentos preparados con dedicación y buenos ingredientes.
            </p>
            <p>
              Nuestro propósito es brindar productos de calidad, una excelente atención y
              diferentes sabores para satisfacer las necesidades de nuestros clientes.
            </p>
          </div>

          <figure className="about__figure reveal">
            <img
              src={nosotrosImg}
              alt="Persona preparando arepas en una plancha en un puesto de comida al aire libre"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="about__cards">
          <article className="card about__card reveal">
            <span className="icon-circle" aria-hidden="true">
              <FaBullseye />
            </span>
            <div>
              <h3>Nuestra misión</h3>
              <p>
                Ofrecer arepas deliciosas, frescas y accesibles, brindando una buena experiencia a
                cada cliente mediante productos de calidad y atención amable.
              </p>
            </div>
          </article>

          <article className="card about__card reveal">
            <span className="icon-circle" aria-hidden="true">
              <FaEye />
            </span>
            <div>
              <h3>Nuestra visión</h3>
              <p>
                Ser un emprendimiento reconocido por su sabor, calidad y variedad, logrando crecer
                y convertirnos en una opción favorita para los amantes de las arepas.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
