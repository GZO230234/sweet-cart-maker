import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Mail, User, CreditCard } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient';
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useNavigate } from 'react-router-dom';

export const CheckoutPage: React.FC = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    deliveryDate: '',
    deliveryTime: '',
    specialInstructions: '',
    paymentMethod: 'stripe',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: ''
  });

  const navigate = useNavigate();

  const [{isPending}] = usePayPalScriptReducer();

  const [minDeliveryDate, setMinDeliveryDate] = useState('');

  useEffect(() => {
    const today = new Date();
    // Añade 3 días a la fecha actual
    today.setDate(today.getDate() + 3); 
    // Formatea como YYYY-MM-DD para el input 'date'
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Meses son 0-11
    const day = String(today.getDate()).padStart(2, '0');
    setMinDeliveryDate(`${year}-${month}-${day}`);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // src/pages/CheckoutPage.tsx

const handleConfirmOrder= async () => {
  setIsSubmitting(true);

  // 1. Prepara los datos de la orden para Supabase
  const orderData = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    address: formData.address,
    city: formData.city,
    delivery_date: formData.deliveryDate, // Asegúrate que el nombre coincida con Supabase
    delivery_time: formData.deliveryTime, // Asegúrate que el nombre coincida con Supabase
    special_instructions: formData.specialInstructions || null, // Guarda null si está vacío
    payment_method: formData.paymentMethod, // Asegúrate que el nombre coincida con Supabase
    cart_items: cart, // Guarda el array del carrito directamente (Supabase lo manejará como JSONB)
    subtotal: subtotal,
    delivery_cost: delivery, // Usa la variable 'delivery' que ya tenías
    total_amount: total // Usa la variable 'total' que ya tenías
    // No incluimos datos de tarjeta (cardNumber, etc.) por seguridad
  };

  // 2. Intenta guardar la orden en Supabase
  const { error } = await supabase
    .from('orders') // El nombre de tu nueva tabla
    .insert([orderData]); // Supabase espera un array

  // 3. Maneja el resultado
  if (error) {
    console.error("Error al guardar la orden:", error);
    toast({
      title: "Error al procesar el pedido",
      description: "Hubo un problema al guardar tu orden. Por favor, inténtalo de nuevo.",
      variant: "destructive",
    });
    setIsSubmitting(false); // Detiene la carga si hay error
  } else {
    // ¡Éxito!
    toast({
      title: "¡Pedido confirmado!",
      // Mantenemos la simulación del correo aquí
      description: "Tu pedido ha sido guardado exitosamente. Se ha simulado el envío de un recibo a tu correo.",
    });
    clearCart();
    setIsSubmitting(false);
    // Puedes redirigir a una página de "Gracias" o a la de inicio
    // navigate('/thank-you'); // Si tienes useNavigate importado
    navigate ('/'); // O simplemente volver al inicio
  }
};

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl font-bold mb-2">Tu carrito está vacío</h1>
          <p className="text-muted-foreground mb-4">
            Agrega algunos productos antes de proceder al checkout.
          </p>
          <Link to="/">
            <Button>Ver Productos</Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const delivery = getTotalPrice()*.03; // Fixed delivery cost
  const total = subtotal + delivery;

  const createOrder = (data:any, actions:any) => {
    console.log("Creando orden de PayPal...");
    const totalAmount = total.toFixed(2);

    return actions.order.create({
      purchase_units: [
        {
          description: "Pedido de Pasteleria",
          amount: {
            currency_code: "MXN",
            value: totalAmount,
          },
        },
      ],
    });
  };
//funcion que se ejecuta despues del pago
  const onApprove = async (data:any, actions:any) => {
    console.log("Pago aprobado. Capturando detalles...", data);

    try{
      //actions.order.capture finaliza la transaccion en paypal
      const details = await actions.order.capture();
      console.log("Pago capturado con exito:", details);

      //esta parte guarda el pago en supabase
      await handleConfirmOrder();

    } catch (error) {
      console.error("Error al capturar el pago:", error);
      toast({
        title: "Error en el pago",
        description: "Hubo un problema al procesar tu pago con PayPal. Intentalo de nuevo",
        variant: "destructive",
      });
    }
  };

  //funcion para manejar errores de Paypal
  const onPayPalError = (err: any) => {
    console.error("Error de PayPal:", err);
    toast({
      title: "Pago cancelado o fallido",
      description: "El proceso de pago con PayPal no se completo",
      variant: "destructive",
    });
  };


  return (
    <div className="min-h-screen pt-20 bg-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continuar comprando
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Información Personal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nombre completo *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="Número de teléfono"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Correo electrónico *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  Dirección de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Dirección completa *</Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="Calle, número, apartamento, referencias"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="city">Ciudad *</Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    placeholder="Ciudad"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Fecha y Hora de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="deliveryDate">Fecha de entrega * (3 días de espera mín)</Label>
                    <Input
                      id="deliveryDate"
                      name="deliveryDate"
                      type="date"
                      value={formData.deliveryDate}
                      onChange={handleInputChange}
                      required
                      min={minDeliveryDate}
                    />
                  </div>
                  <div>
                    <Label htmlFor="deliveryTime">Hora preferida</Label>
                    <select
                      id="deliveryTime"
                      name="deliveryTime"
                      value={formData.deliveryTime}
                      onChange={handleInputChange}
                      className="w-full p-2 border border-border rounded-md"
                    >
                      <option value="">Seleccionar hora</option>
                      <option value="morning">Mañana (8:00 - 12:00)</option>
                      <option value="afternoon">Tarde (12:00 - 17:00)</option>
                      <option value="evening">Noche (17:00 - 20:00)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="specialInstructions">Instrucciones especiales</Label>
                  <Textarea
                    id="specialInstructions"
                    name="specialInstructions"
                    value={formData.specialInstructions}
                    onChange={handleInputChange}
                    placeholder="Detalles adicionales para la entrega, alergias, etc."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Método de Pago - Pago Anticipado Requerido
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground bg-amber-50 p-3 rounded-lg border border-amber-200">
                  ⚠️ Se requiere pago del 100% para confirmar tu pedido y programar la entrega.
                </p>

                <div className="grid gap-4">
                  {/* Stripe */}
                  <label className="flex items-center space-x-3 cursor-pointer p-4 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-muted/20 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="stripe"
                      checked={formData.paymentMethod === 'stripe'}
                      onChange={handleInputChange}
                      className="text-primary"
                    />
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-5 bg-gradient-to-r from-purple-500 to-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">
                        S
                      </div>
                      <span className="font-medium">Tarjeta de Crédito/Débito</span>
                    </div>
                    <div className="ml-auto text-xs text-muted-foreground">
                      Visa, MasterCard, American Express
                    </div>
                  </label>

                  {/* PayPal */}
                  <label className="flex items-center space-x-3 cursor-pointer p-4 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-muted/20 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleInputChange}
                      className="text-primary"
                    />
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                        P
                      </div>
                      <span className="font-medium">PayPal</span>
                    </div>
                    <div className="ml-auto text-xs text-muted-foreground">
                      Pago seguro con PayPal
                    </div>
                  </label>

                  {/* Mercado Pago */}
                  <label className="flex items-center space-x-3 cursor-pointer p-4 border-2 border-border rounded-lg hover:border-primary/50 hover:bg-muted/20 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="mercadopago"
                      checked={formData.paymentMethod === 'mercadopago'}
                      onChange={handleInputChange}
                      className="text-primary"
                    />
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-5 bg-gradient-to-r from-blue-400 to-cyan-400 rounded text-white text-xs flex items-center justify-center font-bold">
                        MP
                      </div>
                      <span className="font-medium">Mercado Pago</span>
                    </div>
                    <div className="ml-auto text-xs text-muted-foreground">
                      PSE, Nequi, Daviplata
                    </div>
                  </label>
                </div>

                {/* Payment Form */}
                {formData.paymentMethod && (
                  <div className="bg-muted/30 p-4 rounded-lg space-y-4 mt-4">
                    <h4 className="font-medium flex items-center">
                      🔒 Información de Pago Segura
                    </h4>
                    
                    {formData.paymentMethod === 'stripe' && (
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="cardNumber">Número de tarjeta</Label>
                          <Input
                            id="cardNumber"
                            name="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor="cardExpiry">Vencimiento</Label>
                            <Input
                              id="cardExpiry"
                              name="cardExpiry"
                              placeholder="MM/YY"
                              value={formData.cardExpiry}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div>
                            <Label htmlFor="cardCVV">CVV</Label>
                            <Input
                              id="cardCVV"
                              name="cardCVV"
                              placeholder="123"
                              value={formData.cardCVV}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.paymentMethod === 'paypal' && (
                      <div className="py-4">
                        {isPending ? (
                          <p>Cargando botones de Paypal...</p>
                        ) : (
                          <PayPalButtons
                            style={{layout: "vertical" }}
                            createOrder={createOrder}
                            onApprove={onApprove}
                            onError={onPayPalError}
                          />
                        )}
                        </div>
                    )}

                    {formData.paymentMethod === 'mercadopago' && (
                      <div className="text-center py-4">
                        <div className="bg-cyan-50 p-4 rounded-lg">
                          <p className="text-sm text-cyan-700">
                            Serás redirigido a Mercado Pago para completar el pago con tu método preferido.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-start text-sm">
                      <div className="flex-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-muted-foreground">
                          Cantidad: {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Envío:</span>
                    <span>{formatPrice(delivery)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                  </div>
                </div>

                {formData.paymentMethod !== 'paypal' && (
                  <Button
                    onClick={handleConfirmOrder}
                    disabled={isSubmitting}
                    className="w-full btn-hero mt-6"
                    size="lg"
                  >
                    {isSubmitting ? 'Procesando...' : 'Confirmar Pedido'}
                  </Button>
                )}

                <p className="text-xs text-muted-foreground text-center">
                  Al confirmar tu pedido, aceptas nuestros términos y condiciones.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};