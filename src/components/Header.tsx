import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { CartDropdown } from './CartDropdown';
import { Button } from '@/components/ui/button';

export const Header: React.FC = () => {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const totalItems = getTotalItems();

  const navigation = [
    { name: 'Inicio', path: '/' },
    { name: 'Quiénes Somos', path: '/about' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border/50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-primary">
              🧁 Dulce Arte
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-medium transition-colors hover:text-primary ${
                    isActive(item.path) 
                      ? 'text-primary border-b-2 border-primary' 
                      : 'text-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Cart and Admin */}
            <div className="flex items-center space-x-4">
              {/* Admin Button */}
              <Link to="/admin">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="hidden md:flex text-muted-foreground hover:text-primary"
                >
                  <User className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>

              {/* Cart Button */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className="relative hover:bg-primary/10"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {totalItems > 0 && (
                    <span className="cart-badge">
                      {totalItems}
                    </span>
                  )}
                </Button>
                
                {/* Cart Dropdown */}
                {isCartOpen && (
                  <CartDropdown onClose={() => setIsCartOpen(false)} />
                )}
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 py-4 border-t border-border/50">
              <div className="flex flex-col space-y-2">
                {navigation.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                      isActive(item.path)
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {/* Mobile Admin Link */}
                <Link
                  to="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`py-2 px-4 rounded-lg font-medium transition-colors flex items-center ${
                    isActive('/admin')
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground hover:bg-muted/50'
                  }`}
                >
                  <User className="h-4 w-4 mr-2" />
                  Administración
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Overlay for cart dropdown */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20"
          onClick={() => setIsCartOpen(false)}
        />
      )}
    </>
  );
};