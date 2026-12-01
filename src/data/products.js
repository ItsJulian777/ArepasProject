// Lista de productos. La sección "Productos" se genera con map() a partir de este arreglo,
// así que para agregar o cambiar un producto basta con editar este archivo.
import arepaQueso from '../assets/images/arepa-queso.jpg';
import arepaPollo from '../assets/images/arepa-pollo.jpg';
import arepaChorizo from '../assets/images/arepa-chorizo.jpg';
import arepaMixta from '../assets/images/arepa-mixta.jpg';

const products = [
  {
    id: 'queso',
    nombre: 'Arepa de queso',
    precio: 5000,
    descripcion:
      'Arepa dorada y crujiente, rellena de delicioso queso fundido, ideal para quienes disfrutan los sabores tradicionales.',
    imagen: arepaQueso,
    alt: 'Arepa colombiana dorada a la que le untan mantequilla, sobre una tabla de madera junto a trozos de queso',
  },
  {
    id: 'pollo',
    nombre: 'Arepa de pollo',
    precio: 7000,
    descripcion:
      'Preparada con pollo desmechado, queso y una combinación de ingredientes que brindan un sabor delicioso.',
    imagen: arepaPollo,
    alt: 'Dos arepas asadas sobre una tabla de madera, una de ellas rellena de pollo desmechado',
  },
  {
    id: 'chorizo',
    nombre: 'Arepa de chorizo',
    precio: 7000,
    descripcion: 'Una deliciosa arepa rellena de chorizo, acompañada de queso y salsas.',
    imagen: arepaChorizo,
    alt: 'Plato con arepas doradas, trozos de chorizo, queso y carne desmechada',
  },
  {
    id: 'mixta',
    nombre: 'Arepa mixta',
    precio: 9000,
    descripcion:
      'Una combinación de pollo, chorizo y queso para quienes desean disfrutar varios sabores en un solo producto.',
    imagen: arepaMixta,
    alt: 'Arepa rellena de carne desmechada, fríjoles, plátano maduro y aguacate sobre un plato negro',
  },
];

export default products;
