import { useEffect } from 'react';

/**
 * Animación de aparición al hacer scroll.
 * Busca todos los elementos con la clase "reveal" y, cuando entran en
 * pantalla, les agrega la clase "is-visible" (definida en index.css).
 * Si la persona prefiere menos movimiento (prefers-reduced-motion),
 * los muestra de inmediato, sin animación.
 */
export default function useReveal() {
  useEffect(() => {
    const elementos = document.querySelectorAll('.reveal');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducirMovimiento || !('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('is-visible');
            observer.unobserve(entrada.target); // Solo se anima una vez.
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
