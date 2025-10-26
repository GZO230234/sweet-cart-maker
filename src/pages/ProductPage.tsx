import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingCart } from 'lucide-react';
// se elimina este import -> import { products } from '@/data/products';
import { supabase } from '@/lib/supabaseClient'; // <--- 3. AÑADE import de Supabase
import { Product } from '@/contexts/CartContext'; // <--- 4. AÑADE import del tipo Product
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  // --- 5. AÑADE ESTADOS PARA CARGA Y DATOS ---
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

// --- 6. AÑADE useEffect PARA BUSCAR EL PRODUCTO PRINCIPAL ---
  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return; // No hacer nada si no hay ID

      setLoading(true);
      setError(false);

      // .single() trae un objeto en lugar de un array, o un error si no lo encuentra
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        console.error('Error al buscar producto:', error);
        setError(true);
      } else {
        setProduct(data);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

// --- 7. AÑADE useEffect PARA BUSCAR PRODUCTOS RELACIONADOS ---
  //    (Se ejecuta DESPUÉS de que el producto principal se haya cargado)
  useEffect(() => {
    const fetchRelatedProducts = async () => {
      if (!product) return; // No buscar si no hay producto principal

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', product.category) // Misma categoría
        .neq('id', product.id)           // Excluir el producto actual
        .limit(3);                       // Limitar a 3

      if (error) {
        console.error('Error al buscar productos relacionados:', error);
      } else if (data) {
        setRelatedProducts(data);
      }
    };

    fetchRelatedProducts();
  }, [product]);

// --- 8. MODIFICA LOS ESTADOS DE CARGA Y ERROR ---
  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p>Cargando producto...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold mb-2">Producto no encontrado</h1>
          <p className="text-muted-foreground mb-4">
            Lo sentimos, no pudimos encontrar el producto que buscas.
          </p>
          <Link to="/">
            <Button>Volver al Catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "¡Agregado al carrito!",
      description: `${quantity} ${product.name} agregado${quantity > 1 ? 's' : ''} a tu carrito`,
    });
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  // Related products (same category, excluding current) SE BORRA ESTE CALCULO
  /*const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);*/

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al catálogo
        </Link>
      </div>

      {/* Product Details */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="relative">
            <div className="product-card p-8 sticky top-24">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-2xl"
              />
              <div className="absolute top-12 right-12 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {product.category}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <div className="text-4xl font-bold text-primary mb-6">
                {formatPrice(product.price)}
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="font-medium">Cantidad:</span>
              <div className="flex items-center border border-border rounded-full">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={decrementQuantity}
                  className="h-10 w-10 rounded-full"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 font-semibold min-w-[60px] text-center">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={incrementQuantity}
                  className="h-10 w-10 rounded-full"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-muted/30 rounded-2xl p-6">
              <div className="flex justify-between items-center text-lg">
                <span>Subtotal:</span>
                <span className="font-bold text-primary text-2xl">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full btn-hero text-lg py-6"
              size="lg"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Agregar al Carrito
            </Button>

            {/* Product Features */}
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  🥛
                </div>
                <span>Ingredientes frescos</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  👨‍🍳
                </div>
                <span>Hecho artesanalmente</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  🚚
                </div>
                <span>Entrega a domicilio</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  ⭐
                </div>
                <span>Calidad garantizada</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">
              También te puede interesar
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/product/${relatedProduct.id}`}
                  className="group block"
                >
                  <div className="product-card p-4 group-hover:shadow-floating">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-32 object-cover rounded-lg mb-3 group-hover:scale-105 transition-transform"
                    />
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-primary font-bold">
                      {formatPrice(relatedProduct.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};