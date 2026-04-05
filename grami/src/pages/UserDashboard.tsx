import React, { useState, useEffect } from 'react';
import { User as UserIcon, Settings, Heart, Building2, Sofa, LogOut, ChevronRight, Plus, LogIn, LayoutDashboard, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth, db, googleProvider, signInWithPopup, onAuthStateChanged, FirebaseUser, doc, getDoc, setDoc } from '../firebase';
import { REFUGES } from '../data';

export default function UserDashboard() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('Cliente');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch or create user profile in Firestore
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role === 'admin' ? 'Administrador' : 'Cliente');
        } else {
          // Create default profile
          await setDoc(userDocRef, {
            uid: currentUser.uid,
            name: currentUser.displayName,
            email: currentUser.email,
            photoURL: currentUser.photoURL,
            role: 'client',
            favorites: []
          });
          setUserRole('Cliente');
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Erro ao fazer login:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  if (loading) return <div className="p-20 text-center font-headline font-bold text-primary animate-pulse">Carregando Perfil...</div>;

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-8">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          <UserIcon className="w-12 h-12" />
        </div>
        <div className="max-w-md space-y-4">
          <h1 className="text-4xl font-extrabold text-on-surface">Bem-vindo ao Grami</h1>
          <p className="text-secondary font-body text-lg">
            Faça login para gerenciar seus refúgios favoritos e ter uma experiência personalizada em Gravatá.
          </p>
        </div>
        <button 
          onClick={handleLogin}
          className="bg-primary text-white font-headline font-bold px-10 py-4 rounded-full shadow-2xl hover:scale-105 transition-transform active:scale-95 flex items-center gap-3"
        >
          <LogIn className="w-6 h-6" /> Entrar com Google
        </button>
      </div>
    );
  }

  const myFavorites = REFUGES.slice(0, 2); // Mocked for now

  return (
    <div className="p-6 md:p-10 space-y-10">
      {/* Profile Header */}
      <header className="flex flex-col md:flex-row items-center gap-6 bg-surface-container-lowest p-8 rounded-3xl editorial-shadow">
        <div className="relative">
          <img 
            src={user.photoURL || 'https://picsum.photos/seed/user/200/200'} 
            className="w-24 h-24 rounded-full object-cover border-4 border-primary-container/20" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 right-0 bg-primary-container text-white p-1.5 rounded-full shadow-lg">
            <Settings className="w-4 h-4" />
          </div>
        </div>
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-extrabold text-on-surface">{user.displayName}</h1>
          <p className="text-secondary font-medium">{user.email}</p>
          <div className="mt-2 inline-block bg-primary-container/10 text-primary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {userRole}
          </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleLogout}
            className="p-3 rounded-full bg-surface-container-low text-secondary hover:text-tertiary transition-colors"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Sponsor Dashboard Card (Element Y) */}
      {userRole === 'Administrador' && (
        <Link to="/sponsor" className="block">
          <section className="bg-primary/5 p-8 rounded-[2.5rem] border-2 border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-primary/10 transition-all group">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-on-surface">Hub Sponsor: Dashboard</h3>
                <p className="text-on-surface-variant font-medium">Acesse sua inteligência de negócios e gatilhos de recomendação.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-primary/20">
              Ver Resultados <ChevronRight className="w-5 h-5" />
            </div>
          </section>
        </Link>
      )}

      {/* User Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* My Listings (Admin Only) */}
        {userRole === 'Administrador' && (
          <section className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Building2 className="text-primary w-6 h-6" /> Meus Anúncios
              </h2>
              <button className="text-primary font-bold text-sm flex items-center gap-1">
                <Plus className="w-4 h-4" /> Novo Anúncio
              </button>
            </div>
            <div className="space-y-4">
              {REFUGES.slice(0, 2).map(p => (
                <div key={p.id} className="bg-surface-container-lowest p-4 rounded-2xl editorial-shadow flex items-center gap-4 group cursor-pointer hover:bg-surface-container-low transition-colors">
                  <img 
                    src={p.images[0]} 
                    className="w-20 h-20 rounded-xl object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-on-surface">{p.title}</h3>
                    <p className="text-xs text-secondary">{p.location}</p>
                    <p className="text-primary font-extrabold mt-1">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.price)}
                    </p>
                  </div>
                  <ChevronRight className="text-outline group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Favorites */}
        <section className={`space-y-6 ${userRole !== 'Administrador' ? 'md:col-span-2' : ''}`}>
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Heart className="text-tertiary w-6 h-6" /> Favoritos
            </h2>
            <button className="text-primary font-bold text-sm">Ver Todos</button>
          </div>
          <div className={`grid gap-4 ${userRole !== 'Administrador' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2'}`}>
            {myFavorites.map(p => (
              <div key={p.id} className="bg-surface-container-lowest rounded-2xl overflow-hidden editorial-shadow group">
                <div className="relative h-32">
                  <img 
                    src={p.images[0]} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur rounded-full text-tertiary">
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-sm truncate">{p.title}</h3>
                  <p className="text-primary font-extrabold text-xs">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(p.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Account Settings Shortcut */}
      <section className="bg-surface-container-low p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-xl font-bold text-on-surface">Configurações da Conta</h3>
          <p className="text-secondary">Gerencie suas preferências, notificações e segurança.</p>
        </div>
        <button className="bg-white text-on-surface px-8 py-3 rounded-full font-bold editorial-shadow hover:bg-primary-container hover:text-white transition-all">
          Acessar Configurações
        </button>
      </section>
    </div>
  );
}
