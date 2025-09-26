import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CartDropdownProps {
  onClose: () => void;
}

export const CartDropdown: React.FC<CartDropdownProps> = ({ onClose }) => {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="floating-card absolute right-0 top-full mt-2 w-80 p-6 z-50">
        <h3 className="font-semibold text-lg mb-4">Tu Carrito</h3>
        <div className="text-center py-8">
          <div className="text-4xl mb-2">🛒</div>
          <p className="text-muted-foreground">Tu carrito está vacío</p>
          <Link to="/" onClick={onClose}>
            <Button variant="outline" className="mt-4">
              Ver Productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="floating-card absolute right-0 top-full mt-2 w-96 z-50">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-lg">Tu Carrito ({cart.length})</h3>
      </div>
      
      <ScrollArea className="max-h-96">
        <div className="p-4 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center space-x-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 object-cover rounded-lg"
              />
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">{item.name}</h4>
                <p className="text-primary font-semibold">
                  {formatPrice(item.price)}
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                
                <span className="font-medium min-w-[20px] text-center">
                  {item.quantity}
                </span>
                
                <Button
                  variant="outline"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive hover:text-destructive"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-border">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-lg">Total:</span>
          <span className="font-bold text-xl text-primary">
            {formatPrice(getTotalPrice())}
          </span>
        </div>
        
        <Link to="/checkout" onClick={onClose}>
          <Button className="w-full btn-hero">
            Proceder al Checkout
          </Button>
        </Link>
      </div>
    </div>
  );
};