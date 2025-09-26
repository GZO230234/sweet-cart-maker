import React from 'react';
import { Heart, Award, Users, Clock } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-glow via-accent to-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Quiénes Somos
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Somos una familia dedicada a crear momentos dulces e inolvidables 
            a través de nuestras deliciosas creaciones artesanales.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Dulce Arte nació en 2018 con un sueño simple: crear postres que no solo 
                  sean deliciosos, sino que también despierten emociones y creen recuerdos 
                  inolvidables en cada bocado.
                </p>
                <p>
                  Comenzamos como un pequeño emprendimiento familiar en la cocina de casa, 
                  experimentando con recetas tradicionales y agregando nuestro toque personal. 
                  Cada producto es elaborado con amor, usando solo los mejores ingredientes 
                  y técnicas artesanales.
                </p>
                <p>
                  Hoy, después de varios años, seguimos comprometidos con la calidad y la 
                  excelencia, llevando dulzura a miles de hogares y celebraciones especiales.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="product-card p-8">
                <div className="text-center">
                  <div className="text-8xl mb-4">👩‍🍳</div>
                  <h3 className="text-xl font-bold mb-2">Ana María González</h3>
                  <p className="text-muted-foreground">Fundadora & Chef Pastelera</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Nuestros Valores
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="product-card p-6">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Pasión</h3>
                <p className="text-muted-foreground text-sm">
                  Cada producto es creado con amor y dedicación, poniendo el corazón 
                  en cada detalle.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="product-card p-6">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Calidad</h3>
                <p className="text-muted-foreground text-sm">
                  Utilizamos solo ingredientes premium y técnicas tradicionales 
                  para garantizar la mejor experiencia.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="product-card p-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Familia</h3>
                <p className="text-muted-foreground text-sm">
                  Somos una empresa familiar que valora las relaciones cercanas 
                  con nuestros clientes.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="product-card p-6">
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Tradición</h3>
                <p className="text-muted-foreground text-sm">
                  Respetamos las recetas tradicionales mientras innovamos 
                  con nuevos sabores y presentaciones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Nuestro Equipo
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="product-card p-6">
                <div className="text-6xl mb-4">👩‍🍳</div>
                <h3 className="text-xl font-bold mb-2">Ana María González</h3>
                <p className="text-primary font-medium mb-2">Chef Pastelera Principal</p>
                <p className="text-sm text-muted-foreground">
                  15 años de experiencia en repostería francesa y colombiana. 
                  Especialista en tortas de bodas.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="product-card p-6">
                <div className="text-6xl mb-4">👨‍🍳</div>
                <h3 className="text-xl font-bold mb-2">Carlos Rodríguez</h3>
                <p className="text-primary font-medium mb-2">Chocolatier</p>
                <p className="text-sm text-muted-foreground">
                  Experto en chocolatería fina y postres con chocolate. 
                  Formado en técnicas europeas.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="product-card p-6">
                <div className="text-6xl mb-4">👩‍💼</div>
                <h3 className="text-xl font-bold mb-2">Laura Martínez</h3>
                <p className="text-primary font-medium mb-2">Atención al Cliente</p>
                <p className="text-sm text-muted-foreground">
                  Encargada de hacer realidad tus sueños dulces y coordinar 
                  cada pedido especial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-br from-primary-glow via-accent to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            ¿Listo para endulzar tu día?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contáctanos para pedidos especiales, tortas personalizadas o cualquier 
            consulta sobre nuestros productos.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-2">📞</div>
              <h3 className="font-bold mb-1">Teléfono</h3>
              <p className="text-sm text-muted-foreground">+57 300 123 4567</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-2">📧</div>
              <h3 className="font-bold mb-1">Email</h3>
              <p className="text-sm text-muted-foreground">info@dulcearte.com</p>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl mb-2">📍</div>
              <h3 className="font-bold mb-1">Ubicación</h3>
              <p className="text-sm text-muted-foreground">Bogotá, Colombia</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};