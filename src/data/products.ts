import { Product } from '@/contexts/CartContext';
import cakeChocolate from '@/assets/cake-chocolate.jpg';
import macarons from '@/assets/macarons.jpg';
import cupcakes from '@/assets/cupcakes.jpg';
import pastries from '@/assets/pastries.jpg';
import weddingCake from '@/assets/wedding-cake.jpg';
import cookies from '@/assets/cookies.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Torta de Chocolate Premium',
    price: 45000,
    image: cakeChocolate,
    description: 'Deliciosa torta de chocolate con fresas frescas y crema batida. Perfecta para celebraciones especiales. Elaborada avec los mejores ingredientes.',
    category: 'Tortas'
  },
  {
    id: '2',
    name: 'Macarons Franceses',
    price: 2500,
    image: macarons,
    description: 'Auténticos macarons franceses en variedad de sabores: vainilla, chocolate, fresa, pistacho y limón. Precio por unidad.',
    category: 'Macarons'
  },
  {
    id: '3',
    name: 'Cupcakes Artesanales',
    price: 3500,
    image: cupcakes,
    description: 'Cupcakes hechos a mano con frosting de vainilla y decoraciones coloridas. Ideales para fiestas infantiles. Precio por unidad.',
    category: 'Cupcakes'
  },
  {
    id: '4',
    name: 'Pastelería Francesa',
    price: 4500,
    image: pastries,
    description: 'Selección de croissants y pasteles franceses artesanales. Horneados diariamente con mantequilla francesa importada.',
    category: 'Pasteles'
  },
  {
    id: '5',
    name: 'Torta de Bodas Elegante',
    price: 350000,
    image: weddingCake,
    description: 'Torta de bodas de 3 pisos con decoración floral elegante. Incluye consulta personalizada y diseño único para tu día especial.',
    category: 'Tortas'
  },
  {
    id: '6',
    name: 'Galletas Gourmet',
    price: 18000,
    image: cookies,
    description: 'Variedad de galletas artesanales: chocolate chip, avena, snickerdoodles. Caja de 12 unidades.',
    category: 'Galletas'
  },
  {
    id: '7',
    name: 'Torta Red Velvet',
    price: 42000,
    image: cakeChocolate,
    description: 'Clásica torta red velvet con frosting de queso crema. Un sabor único que cautiva todos los paladares.',
    category: 'Tortas'
  },
  {
    id: '8',
    name: 'Mini Pasteles',
    price: 2800,
    image: cupcakes,
    description: 'Mini pasteles perfectos para eventos corporativos. Variedad de sabores disponibles. Precio por unidad.',
    category: 'Cupcakes'
  },
  {
    id: '9',
    name: 'Croissants Artesanales',
    price: 3200,
    image: pastries,
    description: 'Croissants tradicionales con mantequilla francesa. Crujientes por fuera, suaves por dentro. Precio por unidad.',
    category: 'Pasteles'
  }
];

// Featured products for carousel
export const featuredProducts = products.filter(product => 
  ['1', '2', '5'].includes(product.id)
);