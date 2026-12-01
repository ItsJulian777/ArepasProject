// =============================================================
// Configuración general del sitio.
// TODOS los datos son de EJEMPLO (proyecto académico ficticio).
// Cámbialos aquí y se actualizarán en toda la página.
// =============================================================

const config = {
  nombre: 'Arepas Las Delicias',
  eslogan: '¡El sabor que alegra tu día!',

  // Número de WhatsApp en formato internacional, sin "+" ni espacios.
  // Número de ejemplo, reemplazar.
  whatsapp: '573000000000',
  // Cómo se muestra el número en pantalla (también de ejemplo, reemplazar).
  whatsappVisible: '+57 300 000 0000',

  // Redes sociales (enlaces de ejemplo, reemplazar si se crean cuentas reales).
  instagramUsuario: '@arepaslasdelicias',
  instagram: 'https://instagram.com/arepaslasdelicias',
  facebookNombre: 'Arepas Las Delicias',
  facebook: 'https://facebook.com/arepaslasdelicias',

  // Correo de ejemplo (example.com es un dominio reservado para ejemplos).
  correo: 'contacto@example.com',

  horario: 'Lunes a sábado, de 8:00 a. m. a 7:00 p. m.',
};

/**
 * Arma un enlace de WhatsApp (wa.me) con un mensaje prellenado.
 * encodeURIComponent convierte espacios, tildes y saltos de línea
 * a un formato válido para la URL.
 */
export function enlaceWhatsApp(mensaje = 'Hola, quiero hacer un pedido en Arepas Las Delicias.') {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Formatea un precio en pesos colombianos: 5000 → "$ 5.000". */
const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});
export function formatearPrecio(valor) {
  // Intl agrega un espacio entre "$" y el número; lo quitamos para que se vea "$5.000".
  return formatoCOP.format(valor).replace(/\s/g, '');
}

export default config;
