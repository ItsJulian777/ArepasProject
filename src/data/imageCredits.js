// =============================================================
// Créditos de las imágenes.
//
// tipoImagenes puede ser:
//   'bancos'        → fotos de Unsplash / Pexels (las actuales).
//   'propias'       → fotografías tomadas por el equipo del proyecto.
//   'provisionales' → ilustraciones de ejemplo.
// El texto del footer cambia automáticamente según este valor.
// =============================================================

export const tipoImagenes = 'bancos';

export const textosCreditos = {
  bancos: 'Imágenes: Unsplash / Pexels (licencia libre)',
  propias: 'Fotografías propias',
  provisionales: 'Imágenes: ilustraciones provisionales creadas para este proyecto',
};

// Un registro por imagen: autor, fuente y enlace a la foto original.
// Las fotos se recortaron a proporción 4:3 y se optimizaron para la web.
// Licencias: https://www.pexels.com/license/ y https://unsplash.com/license
const imageCredits = [
  {
    archivo: 'hero.jpg',
    autor: 'Allan González',
    fuente: 'Pexels',
    enlace: 'https://www.pexels.com/photo/homemade-arepas-on-griddle-being-prepared-30005123/',
  },
  {
    archivo: 'nosotros.jpg',
    autor: 'Connor Scott McManus',
    fuente: 'Pexels',
    enlace: 'https://www.pexels.com/photo/street-vendor-preparing-delicious-arepas-at-market-34570042/',
  },
  {
    archivo: 'arepa-queso.jpg',
    autor: 'Christian Bolaños',
    fuente: 'Pexels',
    enlace: 'https://www.pexels.com/photo/traditional-colombian-arepas-with-cheese-37025263/',
  },
  {
    archivo: 'arepa-pollo.jpg',
    autor: 'Nano Erdozain',
    fuente: 'Pexels',
    enlace: 'https://www.pexels.com/photo/delicious-arepas-with-shredded-chicken-filling-29496091/',
  },
  {
    archivo: 'arepa-chorizo.jpg',
    autor: 'Yerumith Cedeño',
    fuente: 'Pexels',
    enlace: 'https://www.pexels.com/photo/close-up-shot-of-delicious-food-on-ceramic-plate-10896056/',
  },
  {
    archivo: 'arepa-mixta.jpg',
    autor: 'Michael Navarro',
    fuente: 'Unsplash',
    enlace: 'https://unsplash.com/photos/arepa-with-beans-and-fried-plantains-zeM3jG_E2dc',
  },
];

export default imageCredits;
