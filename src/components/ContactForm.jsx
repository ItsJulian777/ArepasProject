import { useEffect, useState } from 'react';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { enlaceWhatsApp } from '../data/config.js';
import './ContactForm.css';

const TIPOS = ['Pedido', 'Encargo para evento', 'Pregunta'];

const VALORES_INICIALES = {
  nombre: '',
  contacto: '',
  tipo: TIPOS[0],
  mensaje: '',
};

/**
 * Revisa los campos y devuelve un objeto con los errores encontrados.
 * Si el objeto está vacío, el formulario es válido.
 */
function validar(valores) {
  const errores = {};
  const nombre = valores.nombre.trim();
  const contacto = valores.contacto.trim();
  const mensaje = valores.mensaje.trim();

  if (!nombre) {
    errores.nombre = 'Por favor, escribe tu nombre.';
  } else if (nombre.length < 2) {
    errores.nombre = 'El nombre debe tener al menos 2 letras.';
  }

  const esCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto);
  const soloDigitos = contacto.replace(/[\s()+-]/g, '');
  const esTelefono = /^\d{7,15}$/.test(soloDigitos);
  if (!contacto) {
    errores.contacto = 'Escribe un teléfono o un correo para poder responderte.';
  } else if (!esCorreo && !esTelefono) {
    errores.contacto = 'Escribe un teléfono válido (solo números) o un correo como nombre@correo.com.';
  }

  if (!TIPOS.includes(valores.tipo)) {
    errores.tipo = 'Selecciona un tipo de solicitud.';
  }

  if (!mensaje) {
    errores.mensaje = 'Por favor, escribe tu mensaje.';
  } else if (mensaje.length < 10) {
    errores.mensaje = `El mensaje debe tener al menos 10 caracteres (llevas ${mensaje.length}).`;
  }

  return errores;
}

// Formulario de contacto: valida en el navegador y abre WhatsApp con el mensaje.
// No hay backend: los datos no se guardan en ningún lado.
export default function ContactForm() {
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  // Si alguien pulsa "Solicitar cotización", se selecciona "Encargo para evento".
  useEffect(() => {
    const alSeleccionar = (e) => {
      if (TIPOS.includes(e.detail)) {
        setValores((v) => ({ ...v, tipo: e.detail }));
      }
    };
    window.addEventListener('seleccionar-tipo', alSeleccionar);
    return () => window.removeEventListener('seleccionar-tipo', alSeleccionar);
  }, []);

  const alCambiar = (e) => {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
    setEnviado(false);
    // Si el campo tenía error, lo quitamos mientras la persona corrige.
    if (errores[name]) {
      setErrores((er) => ({ ...er, [name]: undefined }));
    }
  };

  const alEnviar = (e) => {
    e.preventDefault();
    const nuevosErrores = validar(valores);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      // Llevamos el foco al primer campo con error.
      const primero = Object.keys(nuevosErrores)[0];
      document.getElementById(`campo-${primero}`)?.focus();
      setEnviado(false);
      return;
    }

    // Armamos el mensaje para WhatsApp con los datos del formulario.
    const texto =
      `Hola, Arepas Las Delicias. 👋\n` +
      `Nombre: ${valores.nombre.trim()}\n` +
      `Contacto: ${valores.contacto.trim()}\n` +
      `Tipo de solicitud: ${valores.tipo}\n` +
      `Mensaje: ${valores.mensaje.trim()}`;

    window.open(enlaceWhatsApp(texto), '_blank', 'noopener,noreferrer');
    setEnviado(true);
    setValores(VALORES_INICIALES);
  };

  return (
    <form id="formulario" className="card contact-form" onSubmit={alEnviar} noValidate>
      <h3 className="contact-form__title">Escríbenos</h3>

      <div className="contact-form__field">
        <label htmlFor="campo-nombre">
          Nombre <span aria-hidden="true">*</span>
        </label>
        <input
          id="campo-nombre"
          name="nombre"
          type="text"
          autoComplete="given-name"
          value={valores.nombre}
          onChange={alCambiar}
          aria-required="true"
          aria-invalid={Boolean(errores.nombre)}
          aria-describedby={errores.nombre ? 'error-nombre' : undefined}
          placeholder="¿Cómo te llamas?"
        />
        {errores.nombre && (
          <p id="error-nombre" className="contact-form__error" role="alert">
            {errores.nombre}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="campo-contacto">
          Teléfono o correo <span aria-hidden="true">*</span>
        </label>
        <input
          id="campo-contacto"
          name="contacto"
          type="text"
          inputMode="email"
          value={valores.contacto}
          onChange={alCambiar}
          aria-required="true"
          aria-invalid={Boolean(errores.contacto)}
          aria-describedby={errores.contacto ? 'error-contacto' : undefined}
          placeholder="Ej.: 3001234567 o nombre@correo.com"
        />
        {errores.contacto && (
          <p id="error-contacto" className="contact-form__error" role="alert">
            {errores.contacto}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="campo-tipo">Tipo de solicitud</label>
        <select
          id="campo-tipo"
          name="tipo"
          value={valores.tipo}
          onChange={alCambiar}
          aria-invalid={Boolean(errores.tipo)}
          aria-describedby={errores.tipo ? 'error-tipo' : undefined}
        >
          {TIPOS.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>
        {errores.tipo && (
          <p id="error-tipo" className="contact-form__error" role="alert">
            {errores.tipo}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="campo-mensaje">
          Mensaje <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="campo-mensaje"
          name="mensaje"
          rows="4"
          value={valores.mensaje}
          onChange={alCambiar}
          aria-required="true"
          aria-invalid={Boolean(errores.mensaje)}
          aria-describedby={errores.mensaje ? 'error-mensaje' : undefined}
          placeholder="Cuéntanos qué arepas quieres o en qué te podemos ayudar."
        />
        {errores.mensaje && (
          <p id="error-mensaje" className="contact-form__error" role="alert">
            {errores.mensaje}
          </p>
        )}
      </div>

      <p className="nota contact-form__required">Los campos con * son obligatorios.</p>

      <button type="submit" className="btn btn--primary btn--block">
        <FaPaperPlane aria-hidden="true" /> Enviar por WhatsApp
      </button>

      <p className="nota contact-form__privacy">Tus datos no se guardan: el mensaje se envía directamente por WhatsApp.</p>

      {/* Mensaje de confirmación (aria-live para lectores de pantalla) */}
      <div aria-live="polite">
        {enviado && (
          <p className="contact-form__success">
            <FaCheckCircle aria-hidden="true" /> ¡Gracias! Te redirigimos a WhatsApp para
            completar tu solicitud.
          </p>
        )}
      </div>
    </form>
  );
}
