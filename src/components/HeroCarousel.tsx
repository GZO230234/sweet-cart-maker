import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
// se elimina esta importacion estatica import { featuredProducts } from '@/data/products';
import { supabase } from '@/lib/supabaseClient'; //se agrego la impo con supabase
import { Product } from '@/contexts/CartContext'; // y productos con supabase
import { error } from 'console';

export const HeroCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    async function fetchFeaturedProducts() {
      setLoading(true);
      //esta es la nueva consulta
      const {data, error} = await supabase
        .from('products')
        .select('*')
        .eq('featured', true);//<- Pide solo los que tienen 'is_featured' en 'true'

      if (error) {
        console.error('Error al cargar productos destacados:', error);
      } else if (data) {
        setFeaturedProducts(data);
      }
      setLoading(false);
    }

    fetchFeaturedProducts();
  }, []);

  const nextSlide = () => {
    //se agrego un control por si no hay productos
    if (featuredProducts.length === 0) return;
    setCurrentIndex((prevIndex) => 
      prevIndex === featuredProducts.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    //control de productos
    if (featuredProducts.length ===  0) return;
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? featuredProducts.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    //control si no hay items
    if (featuredProducts.length === 0) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [featuredProducts.length]); //<-----Dependencia anadida

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };
  
  if (loading) {
    return (
      <section className="relative h-[70vh] bg-gradient-to-br from-primary-glow via-accent to-secondary overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-muted-foreground">Cargando productos destacados...</p>
        </div>
      </section>
    );
  }

if (featuredProducts.length === 0) {
    return (
      <section className="relative h-[70vh] bg-gray-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-muted-foreground">No hay productos destacados por el momento.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[70vh] bg-gradient-to-br from-primary-glow via-accent to-secondary overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                Productos
                <span className="block text-primary">Estrella</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                Descubre nuestras creaciones más especiales, elaboradas con amor 
                y los mejores ingredientes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to={`/product/${featuredProducts[currentIndex].id}`}>
                  <Button className="btn-hero">
                    Ver Producto
                  </Button>
                </Link>
                <Button variant="outline" className="bg-white/20 backdrop-blur-sm">
                  Ver Catálogo
                </Button>
              </div>
            </div>

            {/* Featured Product Card */}
            <div className="relative">
              <div className="product-card p-6 max-w-md mx-auto">
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img
                    src={featuredProducts[currentIndex].image}
                    alt={featuredProducts[currentIndex].name}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    ⭐ Estrella
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {featuredProducts[currentIndex].name}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {featuredProducts[currentIndex].description.substring(0, 100)}...
                </p>
                <div className="text-2xl font-bold text-primary">
                  {formatPrice(featuredProducts[currentIndex].price)}
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-soft transition-all hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6 text-primary" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 hover:bg-white rounded-full p-2 shadow-soft transition-all hover:scale-110"
              >
                <ChevronRight className="h-6 w-6 text-primary" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {featuredProducts.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-primary scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-6xl opacity-10 animate-bounce">🧁</div>
      <div className="absolute bottom-20 right-20 text-4xl opacity-10 animate-pulse">🍰</div>
    </section>
  );
};