import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'sponsor' | 'user';
}

/**
 * ProtectedRoute: O Guarda de Segurança do Ecossistema Grami.
 * Verifica autenticação e Papel (Role) antes de liberar o acesso.
 */
export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface gap-4">
        <Loader2 className="w-12 h-12 text-primary-container animate-spin" />
        <p className="font-headline font-bold text-on-surface tracking-tighter">Carregando o Nexo...</p>
      </div>
    );
  }

  if (!user) {
    // Redireciona para a home se não estiver logado (o Header cuida do modal de login)
    // Ou poderíamos ter uma página de login dedicada.
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    // Se for admin, ele pode acessar tudo (opcional, dependendo da regra de negócio)
    if (role === 'admin') return <>{children}</>;
    
    // Redireciona para a home se não tiver o papel necessário
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
