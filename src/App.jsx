import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Products from './components/Products.jsx';
import ValueProposition from './components/ValueProposition.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import useReveal from './hooks/useReveal.js';

// Componente principal: une todas las secciones de la página.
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
        <ValueProposition />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
