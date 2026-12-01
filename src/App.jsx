import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Products from './components/Products.jsx';
import useReveal from './hooks/useReveal.js';

// Componente principal: une todas las secciones de la página.
// Avance del 50 %: Inicio, Quiénes somos y Productos.
// Pendiente: Propuesta de valor, Contacto (con formulario), footer y botón flotante de WhatsApp.
export default function App() {
  // Activa la animación de aparición al hacer scroll.
  useReveal();

  return (
    <>
      {/* Enlace oculto para quienes navegan con teclado */}
      <a className="skip-link" href="#inicio">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Products />
      </main>
    </>
  );
}
