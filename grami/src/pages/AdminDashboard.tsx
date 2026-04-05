import React, { useState } from 'react';
import { ShieldCheck, Users, TrendingUp, Settings, Database, CheckCircle, AlertCircle, Loader2, Zap, LayoutDashboard, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { seedGramiData } from '../services/seedService';
import { db } from '../firebase';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [seedStatus, setSeedStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleManualSeed = async () => {
    setSeedStatus('loading');
    setErrorMessage(null);
    try {
      await seedGramiData();
      setSeedStatus('success');
      setTimeout(() => setSeedStatus('idle'), 5000);
    } catch (error) {
      console.error('Erro no seed manual:', error);
      setSeedStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Erro desconhecido');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12 flex items-center justify-start">
        <div className="w-full flex items-center gap-6 bg-surface-container-low p-6 rounded-[2.5rem] border border-outline-variant/10 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt={user.displayName || 'Admin'} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            ) : (
              <ShieldCheck className="text-primary w-8 h-8" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-on-surface tracking-tight">{user?.displayName || 'Curador Grami'}</h2>
              <CheckCircle className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full uppercase tracking-widest">
                Administrador Mestre
              </span>
              <span className="text-[10px] text-on-surface-variant font-bold flex items-center gap-1">
                <Activity className="w-3 h-3" /> Nexo Ativo
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Usuários Ativos', value: '1,240', icon: Users, color: 'text-blue-500' },
          { label: 'Novos Refúgios', value: '12', icon: TrendingUp, color: 'text-green-500' },
          { label: 'Pontes (Leads)', value: '84', icon: TrendingUp, color: 'text-purple-500' },
          { label: 'Saúde do Banco', value: '100%', icon: Database, color: 'text-primary-container' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm">
            <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">{stat.label}</p>
            <p className="text-3xl font-black text-on-surface">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/10">
            <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-6 flex items-center gap-3">
              <Database className="w-6 h-6 text-primary" />
              Ações de Curadoria
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={handleManualSeed}
                disabled={seedStatus === 'loading'}
                className={`p-6 rounded-2xl flex items-center gap-4 transition-all border shadow-sm ${
                  seedStatus === 'loading' ? 'bg-surface-container-highest cursor-not-allowed' :
                  seedStatus === 'success' ? 'bg-green-500/10 border-green-500/20' :
                  'bg-surface-container-high border-outline-variant/10 hover:bg-surface-container-highest'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  seedStatus === 'loading' ? 'bg-primary/20' :
                  seedStatus === 'success' ? 'bg-green-500/20' :
                  'bg-primary-container/10'
                }`}>
                  {seedStatus === 'loading' ? <Loader2 className="w-6 h-6 text-primary animate-spin" /> :
                   seedStatus === 'success' ? <CheckCircle className="w-6 h-6 text-green-500" /> :
                   <Database className="w-6 h-6 text-primary-container" />}
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface text-lg">Popular Banco (Seed)</p>
                  <p className="text-[10px] text-outline uppercase tracking-widest font-bold">Dados Iniciais do Ecossistema</p>
                </div>
              </button>

              <button className="p-6 bg-surface-container-high rounded-2xl flex items-center gap-4 hover:bg-surface-container-highest transition-all border border-outline-variant/10 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface text-lg">Gerir Parceiros</p>
                  <p className="text-[10px] text-outline uppercase tracking-widest font-bold">8 solicitações pendentes</p>
                </div>
              </button>
            </div>
            
            {seedStatus === 'error' && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-bold">Erro: {errorMessage}</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/10">
          <h3 className="text-xl font-bold mb-6">Logs do Nexo</h3>
          <div className="space-y-4">
            {[
              'Novo refúgio cadastrado por Imobiliária Serra Azul',
              'Sponsor "Móveis do Polo" atualizou gatilhos',
              'Ponte estabelecida em "Chácara Mirante do Sol"',
            ].map((log, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-on-surface-variant">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                <p>{log}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
