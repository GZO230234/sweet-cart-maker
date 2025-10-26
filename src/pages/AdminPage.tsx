// src/pages/AdminPage.tsx

import React, { useState, useEffect } from 'react'; // <--- 1. Importa useEffect
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/supabaseClient'; // <--- 2. Importa Supabase
import { Product } from '@/contexts/CartContext'; // <--- 3. Importa tu tipo Product

// 4. Ya no necesitamos 'initialProducts'

export const AdminPage: React.FC = () => {
  // 5. Inicializa 'products' como un array vacío
  const [products, setProducts] = useState<Product[]>([]);
  // 6. Añade estado de carga para la página
  const [loading, setLoading] = useState(true); 
  const [editingProduct, setEditingProduct] = useState<Product | null>(null); // <--- Tipado
  const [isAddingNew, setIsAddingNew] = useState(false);
  // 7. Añade estado de carga para el formulario
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
    category: 'postres',
    featured: false
  });
  const { toast } = useToast();
const navigate = useNavigate();

  // 8. CREA UNA FUNCIÓN PARA LEER LOS PRODUCTOS
  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name', { ascending: true }); // Opcional: ordenarlos

    if (error) {
      console.error("Error cargando productos:", error);
      toast({
        title: "Error al cargar productos",
        description: error.message,
        variant: "destructive"
      });
    } else if (data) {
      setProducts(data);
    }
    setLoading(false);
  };

  // 9. LLAMA A fetchProducts() CUANDO LA PÁGINA CARGUE
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error al cerrar sesión",
        description: error.message,
        variant: "destructive"
      });
    } else {
      navigate('/login'); // Redirige al login
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  // 10. MODIFICA handleSaveProduct PARA QUE SEA ASÍNCRONO Y USE SUPABASE
  const handleSaveProduct = async () => { // <--- async
    if (!formData.name || !formData.price || !formData.description) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true); // <--- Inicia la carga del formulario

    // Prepara el objeto de datos para Supabase
    const productData = {
      name: formData.name,
      price: parseInt(formData.price),
      description: formData.description,
      image: formData.image,
      category: formData.category,
      featured: formData.featured
    };

    let error;

    if (editingProduct) {
      // LÓGICA DE UPDATE
      const productData = {
        name: formData.name,
        price: parseInt(formData.price),
        description: formData.description,
        image: formData.image || null, // Guarda null si está vacío
        category: formData.category,
        featured: formData.featured
      };

      const { error: updateError } = await supabase
        .from('products')
        .update(productData)
        .eq('id', editingProduct.id);
      error = updateError;

      toast({
        title: error ? "Error" : "Producto actualizado",
        description: error ? error.message : "El producto se ha actualizado exitosamente.",
        variant: error ? "destructive" : "default"
      });
    } else {
      // LÓGICA DE INSERT
      // Supabase insert espera un array de objetos

      const productData = {
        id: crypto.randomUUID(), // <--- ¡AÑADE ESTA LÍNEA!
        name: formData.name,
        price: parseInt(formData.price),
        description: formData.description,
        image: formData.image || null, // Guarda null si está vacío
        category: formData.category,
        featured: formData.featured
      };

      const { error: insertError } = await supabase
        .from('products')
        .insert([productData]);
      error = insertError;
      
      toast({
        title: error ? "Error" : "Producto agregado",
        description: error ? error.message : "El nuevo producto se ha agregado exitosamente.",
        variant: error ? "destructive" : "default"
      });
    }

    if (!error) {
      resetForm();
      fetchProducts(); // <--- Recarga la lista de productos
    }
    setIsSubmitting(false); // <--- Termina la carga del formulario
  };

  // 11. MODIFICA handleEditProduct PARA USAR EL TIPO 'Product'
  const handleEditProduct = (product: Product) => { // <--- Tipado
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      price: product.price ? product.price.toString() : '',
      description: product.description || '',
      image: product.image || '',
      category: product.category || 'postres',
      featured: product.featured || false // Asegura que no sea null/undefined
    });
    setIsAddingNew(true);
  };

// correccion y limpieza de formulario
const handleOpenAddMode = () => {
  setEditingProduct(null); // Limpia cualquier producto que se estuviera editando
  setFormData({ // Resetea el formulario a sus valores por defecto
    name: '',
    price: '',
    description: '',
    image: '',
    category: 'postres',
    featured: false
  });
  setIsAddingNew(true); // Abre el modal
};

  // 12. MODIFICA handleDeleteProduct PARA QUE SEA ASÍNCRONO
  const handleDeleteProduct = async (productId: string) => { // <--- async
    // Opcional: pedir confirmación
    // if (!confirm("¿Estás seguro de que quieres eliminar este producto?")) {
    //   return;
    // }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', productId);

    toast({
      title: error ? "Error" : "Producto eliminado",
      description: error ? error.message : "El producto se ha eliminado exitosamente.",
      variant: error ? "destructive" : "default"
    });

    if (!error) {
      fetchProducts(); // <--- Recarga la lista de productos
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      description: '',
      image: '',
      category: 'postres',
      featured: false
    });
    setEditingProduct(null);
    setIsAddingNew(false);
  };

  // 13. AÑADE EL ESTADO DE CARGA PRINCIPAL
  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-muted/20 flex items-center justify-center">
        <p>Cargando panel de administración...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-muted/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          
          {/* --- Reemplazamos "Volver" por "Cerrar Sesión" --- */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={handleLogout}>
              {/* Asegúrate de importar LogOut de 'lucide-react' */}
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar Sesión
            </Button>
            <h1 className="text-3xl font-bold">Panel de Administración</h1>
          </div>
          {/* --- Fin del cambio --- */}

          <Dialog open={isAddingNew} onOpenChange={(open) => {
            if (!open) {
              // Si el modal se está cerrando (por la "X" o clic afuera),
              // llama a resetForm() para que limpie todo el estado.
              resetForm();
            } else {
              // Si se está abriendo, solo actualiza el estado.
              setIsAddingNew(true);
            }
          }}
          >
            <DialogTrigger asChild>
              <Button onClick={handleOpenAddMode}>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Producto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              {/* El contenido del modal (formulario) no cambia */}
              <DialogHeader>
                <DialogTitle>
                  {editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {/* ... (Inputs de name, price) ... */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nombre del producto *</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="Ej: Torta de chocolate" />
                  </div>
                  <div>
                    <Label htmlFor="price">Precio (MXN) *</Label>
                    <Input id="price" name="price" type="number" value={formData.price} onChange={handleInputChange} placeholder="45000" />
                  </div>
                </div>
                {/* ... (Textarea de description) ... */}
                <div>
                  <Label htmlFor="description">Descripción *</Label>
                  <Textarea id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="Describe el producto..." rows={3} />
                </div>
                {/* ... (Inputs de category, image) ... */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Categoría</Label>
                    <select id="category" name="category" value={formData.category} onChange={handleInputChange} className="w-full p-2 border border-border rounded-md">
                      <option value="postres">Postres</option>
                      <option value="tortas">Tortas</option>
                      <option value="galletas">Galletas</option>
                      <option value="pasteles">Pasteles</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="image">URL de imagen</Label>
                    <Input id="image" name="image" value={formData.image} onChange={handleInputChange} placeholder="/src/assets/producto.jpg" />
                  </div>
                </div>
                {/* ... (Checkbox de featured) ... */}
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="featured" name="featured" checked={formData.featured} onChange={handleInputChange} className="rounded" />
                  <Label htmlFor="featured">Producto destacado (aparece en el carrusel)</Label>
                </div>
                {/* ... (Botones de Cancelar, Guardar) ... */}
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={resetForm} disabled={isSubmitting}>
                    <X className="h-4 w-4 mr-2" />
                    Cancelar
                  </Button>
                  <Button onClick={handleSaveProduct} disabled={isSubmitting}>
                    <Save className="h-4 w-4 mr-2" />
                    {isSubmitting ? 'Guardando...' : (editingProduct ? 'Actualizar' : 'Guardar')}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* --- CAMBIO AQUÍ: Eliminamos el <Card> y <CardContent> --- */}

        {/* Título de la lista (antes estaba en CardHeader) */}
        <h2 className="text-2xl font-semibold mb-4">
          Productos del Catálogo ({products.length})
        </h2>

        {/* Lista de productos (ahora sin <Card>) */}
        <div className="grid gap-4">
          {products.map((product) => (
            // Esta es la tarjeta de producto individual, que sí es blanca
            <div 
              key={product.id} 
              className="flex items-center justify-between p-4 bg-white rounded-lg border border-border shadow-sm"
            >
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-muted-foreground text-xs">Sin imagen</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(product.price)} • {product.category}
                    {product.featured && ' • Destacado'}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {product.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleEditProduct(product)}
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleDeleteProduct(product.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Estado vacío (ahora sin <Card>) */}
        {products.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed">
            <p className="text-muted-foreground">No hay productos en el catálogo</p>
            <Button 
              className="mt-4" 
              onClick={() => setIsAddingNew(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Agregar primer producto
            </Button>
          </div>
        )}
        {/* --- FIN DEL CAMBIO --- */}
      </div>
    </div>
  );
};