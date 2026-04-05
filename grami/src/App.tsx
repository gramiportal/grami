import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import RefugioCatalog from './pages/RefugioCatalog';
import RefugioDetails from './pages/RefugioDetails';
import AmbientacaoCatalog from './pages/AmbientacaoCatalog';
import AmbientacaoDetails from './pages/AmbientacaoDetails';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import SponsorDashboard from './pages/SponsorDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/refugios" element={<RefugioCatalog />} />
        <Route path="/refugio/:id" element={<RefugioDetails />} />
        <Route path="/ambientacoes" element={<AmbientacaoCatalog />} />
        <Route path="/ambientacao/:id" element={<AmbientacaoDetails />} />
        
        {/* Porta do Morador/Visitante */}
        <Route path="/perfil" element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        } />
        <Route path="/favoritos" element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        } />

        {/* Porta do Lojista (Sponsor) */}
        <Route path="/sponsor" element={
          <ProtectedRoute requiredRole="sponsor">
            <SponsorDashboard />
          </ProtectedRoute>
        } />

        {/* A Porta Mestra (Sua Chave: gramiportal@gmail.com) */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </Layout>
  );
}
