// src/components/ProtectedRoute.tsx

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Session } from '@supabase/supabase-js';
import { Navigate, Outlet } from 'react-router-dom';

export function ProtectedRoute() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Obtenemos la sesión actual al cargar el componente
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // 2. Escuchamos cambios en la autenticación (ej. si inicia o cierra sesión)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    // 3. Limpiamos la suscripción cuando el componente se "desmonta"
    return () => subscription.unsubscribe();
  }, []);

  // Si estamos verificando, muestra un mensaje de carga
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Verificando autenticación...</p>
      </div>
    );
  }

  // Si no está cargando, tomamos la decisión:
  // Si HAY sesión (session no es null), muestra la ruta hija (AdminPage)
  // Si NO HAY sesión (session es null), redirige a /login
  return session ? <Outlet /> : <Navigate to="/login" replace />;
}