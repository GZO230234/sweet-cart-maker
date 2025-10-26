// src/pages/LoginPage.tsx

import React, { useState } from 'react';
import { supabase } from '@/lib/supabaseClient'; // Tu cliente de Supabase
import { Link, useNavigate } from 'react-router-dom'; // Para redirigir al usuario
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue
    setLoading(true);
    setError(null);

    try {
      // Esta es la función mágica de Supabase para iniciar sesión
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        console.error('Error al iniciar sesión:', error.message);
        setError('Email o contraseña incorrectos. Inténtalo de nuevo.');
      } else if (data.user) {
        // ¡Inicio de sesión exitoso!
        // Redirigimos al usuario a la página de administrador
        navigate('/admin');
      }
    } catch (err) {
      console.error('Error inesperado:', err);
      setError('Ocurrió un error inesperado. Por favor, inténtalo más tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Acceso de Administrador
        </h2>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ejemplo.com"
              required
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="mt-1"
            />
          </div>

          {/* Muestra el error si existe */}
          {error && (
            <p className="text-sm text-red-600 text-center">{error}</p>
          )}

          <div>
            <Button 
              type="submit" 
              className="w-full btn-hero" 
              disabled={loading}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </div>
        </form>
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}