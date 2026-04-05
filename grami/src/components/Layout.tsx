import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Building2, Sofa, Heart, User, Search, SlidersHorizontal, Zap, Shield, LayoutDashboard, UserCircle, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { useFilters } from '../context/FilterContext';
import { useAuth } from '../context/AuthContext';
import { FilterDrawer } from './FilterDrawer';
import { GramiAssistant } from './GramiAssistant';
import { AuthModal } from './AuthModal';

export function DevAccessPanel() {
  const { user, role } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Hardcoded check for the master admin email
  const isMaster = user?.email === 'gramiportal@gmail.com';

  if (!isMaster) return null;

  const devLinks = [
    { path: '/admin', icon: Shield, label: 'Admin Master' },
    { path: '/sponsor', icon: LayoutDashboard, label: 'Sponsor Panel' },
    { path: '/perfil', icon: UserCircle, label: 'User Profile' },
    { path: '/', icon: Home, label: 'Home Page' },
  ];

  return (
    <div className="fixed left-6 bottom-32 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            className="mb-4 bg-surface-container-high border-2 border-primary-container rounded-3xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl w-56"
          >
            <div className="flex items-center justify-between mb-4 px-2">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-container">Dev Access</p>
              <span className="bg-primary-container text-white text-[8px] px-1.5 py-0.5 rounded-full">MASTER</span>
            </div>
            <div className="space-y-1">
              {devLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-container/10 text-on-surface transition-all group border border-transparent hover:border-primary-container/20"
                >
                  <link.icon className="w-4 h-4 text-primary-container group-hover:scale-125 transition-transform" />
                  <span className="text-xs font-bold">{link.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all border-4 ${
          isOpen ? 'bg-primary-container border-white text-white' : 'bg-white border-primary-container text-primary-container'
        }`}
      >
        <Settings className={`w-8 h-8 ${isOpen ? 'animate-spin-slow' : ''}`} />
      </motion.button>
    </div>
  );
}

export function Header() {
  const { setIsFilterDrawerOpen } = useFilters();
  const { user, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const openAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };
  
  return (
    <header className="bg-surface sticky top-0 z-50 flex items-center justify-between px-6 py-4 w-full editorial-shadow">
      <div className="flex items-center gap-4">
        <Search className="text-primary-container w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity" />
      </div>
      
      <Link to="/" className="text-xl font-extrabold tracking-tight text-on-background font-headline flex items-center gap-2">
        <span className="bg-primary-container text-white px-2 py-0.5 rounded">G</span>
        Grami
      </Link>
      
      <div className="flex items-center gap-4">
        <SlidersHorizontal 
          onClick={() => setIsFilterDrawerOpen(true)}
          className="text-primary-container w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity" 
        />
        
        <div className="hidden sm:flex items-center gap-4 border-l border-outline-variant/30 pl-4">
          {!user ? (
            <>
              <button 
                onClick={() => openAuth('register')}
                className="text-[10px] font-bold uppercase tracking-widest text-primary-container hover:opacity-70 transition-opacity"
              >
                Registrar
              </button>
              <button 
                onClick={() => openAuth('login')}
                className="text-[10px] font-bold uppercase tracking-widest text-primary-container hover:opacity-70 transition-opacity"
              >
                Entrar
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Olá, {user.displayName?.split(' ')[0]}</span>
              <button 
                onClick={logout}
                className="text-[10px] font-bold uppercase tracking-widest text-primary-container hover:opacity-70 transition-opacity"
              >
                Sair
              </button>
            </div>
          )}
        </div>

        <div className="sm:hidden flex items-center gap-3">
          {!user ? (
            <button 
              onClick={() => openAuth('login')}
              className="text-[9px] font-bold uppercase tracking-tighter text-primary-container"
            >
              Entrar
            </button>
          ) : (
            <button 
              onClick={logout}
              className="text-[9px] font-bold uppercase tracking-tighter text-primary-container"
            >
              Sair
            </button>
          )}
        </div>
      </div>
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode} 
      />
    </header>
  );
}

export function BottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/refugios', icon: Building2, label: 'Refúgios' },
    { path: '/ambientacoes', icon: Sofa, label: 'Ambientação' },
    { path: '/perfil', icon: User, label: 'Perfil' },
  ];

  // Add Sponsor link if admin (mocking for now, in a real app check role)
  if (user?.email === 'gramiportal@gmail.com') {
    navItems.splice(3, 0, { path: '/sponsor', icon: Zap, label: 'Sponsor' });
  }

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 bg-white/80 backdrop-blur-xl">
      <div className="fixed bottom-4 left-4 right-4 rounded-2xl mx-auto max-w-md bg-white shadow-[0_12px_32px_-4px_rgba(26,26,26,0.1)] flex justify-around items-center py-2 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl transition-all duration-200 active:scale-90 ${
                isActive 
                  ? 'text-primary-container bg-surface-container-low' 
                  : 'text-secondary hover:text-primary-container'
              }`}
            >
              <item.icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1 font-body">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <FilterDrawer />
      <GramiAssistant />
      <DevAccessPanel />
      <main className="flex-1 pb-32">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
