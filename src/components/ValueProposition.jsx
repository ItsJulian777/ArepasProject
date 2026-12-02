import benefits from '../data/benefits.js';
import './ValueProposition.css';

// Sección 4: Propuesta de valor
export default function ValueProposition() {
  return (
    <section id="propuesta" className="section" aria-labelledby="titulo-propuesta">
      <div className="container">
        <header className="section__header reveal">
          <span className="section__eyebrow">Propuesta de valor</span>
          <h2 id="titulo-propuesta" className="section__title">
            ¿Por qué elegir Arepas Las Delicias?
          </h2>
          <p className="section__lead">
            En Arepas Las Delicias nos preocupamos por ofrecer productos que se destaquen por su
            sabor, calidad y buen precio.
          </p>
        </header>

        {/* Beneficios generados desde data/benefits.js */}
        <ul className="value__grid">
          {benefits.map(({ id, icono: Icono, titulo, texto }) => (
            <li key={id} className="card value__item reveal">
              <span className="icon-circle" aria-hidden="true">
                <Icono />
              </span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>

        <p className="value__closing reveal">
          Queremos que cada cliente disfrute una experiencia deliciosa y tenga motivos para
          regresar.
        </p>
      </div>
    </section>
  );
}
