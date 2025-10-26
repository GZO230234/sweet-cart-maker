import React, { useState, useEffect } from 'react'; //se agrego useEffect
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
//se elimina import { products } from '@/data/products';
import { supabase } from '@/lib/supabaseClient'; // se agrega el cliente de supabase
import { Product } from '@/contexts/CartContext'; // se agrega su tipo de dato
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export const ProductGrid: React.FC = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [filter, setFilter] = useState('Todos');

  //se agregan estas 2 lineas
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
 
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = filter === 'Todos' 
    ? products 
    : products.filter(product => product.category === filter);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: "Producto agregado",
      description: `${product.name} se agregó a tu carrito`,
    });
  };

  //Se agrego para cargar datos
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true); // Empezamos a cargar
      
      const { data, error } = await supabase
        .from('products') // El nombre de tu tabla en Supabase
        .select('*');     // Trae todas las columnas

      if (error) {
        console.error('Error al cargar productos:', error);
      } else if (data) {
        setProducts(data); // ¡Guarda los productos en el estado!
      }
      setLoading(false); // Terminamos de cargar
    }

    fetchProducts();
  }, []); // El [] significa "ejecutar solo una vez"

  if (loading) {
      return (
        <section className='py-16'>
          <div className='container mx-auto px-4 text-center'>
            <p className='text-muted-foreground'>Cargando productos...</p>
          </div>
        </section>
      );
    }

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestros Productos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cada producto es elaborado artesanalmente con ingredientes de la más alta calidad. 
            Encuentra el dulce perfecto para cada ocasión especial.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className={filter === category ? "btn-hero" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group block"
            >
              <div className="product-card p-6 group-hover:shadow-floating">
                {/* Product Image */}
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Quick Add Button */}
                  <button
                    onClick={(e) => handleQuickAdd(e, product)}
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white rounded-full p-2 shadow-soft opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  >
                    <Plus className="h-4 w-4 text-primary" />
                  </button>
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(product.price)}
                    </span>
                    
                    <Button 
                      size="sm" 
                      className="btn-secondary opacity-0 group-hover:opacity-100 transition-all duration-300"
                      onClick={(e) => handleQuickAdd(e, product)}
                    >
                      Agregar
                    </Button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-muted-foreground">No se encontraron productos en esta categoría</p>
          </div>
        )}
      </div>
    </section>
  );
};