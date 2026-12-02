// Beneficios de la propuesta de valor. Cada uno tiene un ícono de react-icons.
import { FaLeaf, FaLayerGroup, FaFire, FaTags, FaSmile, FaHeart } from 'react-icons/fa';

const benefits = [
  {
    id: 'ingredientes',
    icono: FaLeaf,
    titulo: 'Ingredientes frescos y de calidad',
    texto: 'Seleccionamos cada ingrediente para que cada bocado sea fresco y delicioso.',
  },
  {
    id: 'variedad',
    icono: FaLayerGroup,
    titulo: 'Variedad de productos y sabores',
    texto: 'Queso, pollo, chorizo o mixta: hay una arepa para cada antojo.',
  },
  {
    id: 'preparacion',
    icono: FaFire,
    titulo: 'Preparación al momento',
    texto: 'Asamos tu arepa cuando la pides, para que te llegue caliente y crujiente.',
  },
  {
    id: 'precios',
    icono: FaTags,
    titulo: 'Precios accesibles',
    texto: 'Comer rico no tiene que ser costoso: precios pensados para todos.',
  },
  {
    id: 'atencion',
    icono: FaSmile,
    titulo: 'Atención amable y personalizada',
    texto: 'Te escuchamos y preparamos tu pedido a tu gusto, con una sonrisa.',
  },
  {
    id: 'tradicion',
    icono: FaHeart,
    titulo: 'Sabor tradicional colombiano',
    texto: 'Recetas inspiradas en la cocina de nuestras abuelas y de nuestra tierra.',
  },
];

export default benefits;
