import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Bed, Waves, Maximize, ShieldCheck, Bot, Sparkles, X, Loader2 } from 'lucide-react';
import { RefugioCard } from '../modules/housing/components/RefugioCard';
import { AmbientacaoCard } from '../modules/living/components/AmbientacaoCard';
import { useRefugios } from '../modules/housing/services/housingService';
import { useAmbientacoes } from '../modules/living/services/livingService';
import { auth } from '../firebase';
import { seedGramiData } from '../services/seedService';
import { motion, AnimatePresence } from 'motion/react';
import { GramiChat } from '../components/GramiChat';

export default function Home() {
  const [isInlineChatActive, setIsInlineChatActive] = useState(false);
  const { refugios, loading: loadingRefugios } = useRefugios();
  const { ambientacoes, loading: loadingAmbientacoes } = useAmbientacoes();

  // Silent Auto-Seed for Admin
  React.useEffect(() => {
    const tryAutoSeed = async () => {
      if (!loadingRefugios && refugios.length === 0 && auth.currentUser?.email === "gramiportal@gmail.com") {
        console.log("Grami: Banco vazio detectado. Iniciando curadoria automática...");
        try {
          await seedGramiData();
        } catch (e) {
          console.error("Erro no auto-seed:", e);
        }
      }
    };
    tryAutoSeed();
  }, [loadingRefugios, refugios.length, auth.currentUser]);

  const dealOfTheDay = refugios[0];
  const featuredAmbientation = ambientacoes.slice(0, 5);

  return (
    <div className="px-6 space-y-10 mt-6 pb-20">
      {/* Welcome Header */}
      <section className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-primary opacity-70">Bem-vindo a Gravatá</p>
        <h2 className="text-4xl font-extrabold text-on-surface leading-tight">Encontre o seu refúgio na serra.</h2>
      </section>

      {/* Search Bar */}
      <section className="relative">
        <div className="bg-surface-container-high rounded-full px-6 py-4 flex items-center gap-4 shadow-sm">
          <MapPin className="text-primary w-5 h-5" />
          <input 
            className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-medium placeholder:text-outline" 
            placeholder="Onde você quer morar?" 
            type="text"
          />
        </div>
      </section>

      {/* Category Grid */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-2xl font-bold text-on-surface">Explorar Categorias</h3>
          <Link to="/refugios" className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-1">
            Ver Tudo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-12 gap-4 h-[320px]">
          <Link to="/refugios" className="col-span-7 bg-surface-container-low rounded-2xl overflow-hidden relative group">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <p className="text-white font-bold text-xl">Refúgios</p>
              <p className="text-white/80 text-sm">Vista para o Vale</p>
            </div>
          </Link>
          <div className="col-span-5 flex flex-col gap-4">
            <Link to="/refugios" className="h-1/2 bg-surface-container-low rounded-2xl overflow-hidden relative group">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://images.unsplash.com/photo-1449156001533-cb39c7738370?auto=format&fit=crop&q=80&w=1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-bold">Casas</p>
              </div>
            </Link>
            <Link to="/ambientacoes" className="h-1/2 bg-surface-container-low rounded-2xl overflow-hidden relative group">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-bold">Ambientação</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Deal of the Day */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-tertiary"></span>
          <h3 className="text-xl font-extrabold text-on-surface uppercase tracking-tight">Oportunidade do Dia</h3>
        </div>
        {loadingRefugios ? (
          <div className="h-64 bg-surface-container-low rounded-[2rem] animate-pulse flex flex-col p-8 gap-4">
            <div className="h-8 w-1/3 bg-surface-container-high rounded-full" />
            <div className="h-4 w-1/2 bg-surface-container-high rounded-full" />
            <div className="mt-auto h-12 w-full bg-surface-container-high rounded-2xl" />
          </div>
        ) : dealOfTheDay ? (
          <RefugioCard refugio={dealOfTheDay} />
        ) : (
          <div className="p-10 text-center bg-surface-container-low rounded-[2rem]">
            <p className="text-on-surface-variant font-medium">Nenhum refúgio disponível no momento.</p>
          </div>
        )}
      </section>

      {/* Featured Ambientation */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-2xl font-bold text-on-surface">Ambientação & Lifestyle</h3>
          <Link to="/ambientacoes" className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-1">
            Ver Tudo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar -mx-6 px-6">
          {loadingAmbientacoes ? (
            <div className="flex gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-72 h-96 bg-surface-container-low rounded-[2.5rem] animate-pulse flex flex-col p-6 gap-4">
                  <div className="h-48 w-full bg-surface-container-high rounded-2xl" />
                  <div className="h-6 w-3/4 bg-surface-container-high rounded-full" />
                  <div className="h-4 w-1/2 bg-surface-container-high rounded-full" />
                </div>
              ))}
            </div>
          ) : featuredAmbientation.length > 0 ? (
            featuredAmbientation.map(item => (
              <div key={item.id} className="w-72 shrink-0">
                <AmbientacaoCard ambientacao={item} />
              </div>
            ))
          ) : (
            <p className="text-on-surface-variant font-medium">Nenhuma ambientação disponível.</p>
          )}
        </div>
      </section>

      {/* Authority Partners Section */}
      <section className="bg-surface-container-low -mx-6 px-6 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-extrabold text-on-surface tracking-tight">Autoridade em Gravatá</h3>
          <p className="text-secondary text-sm">Conectando você aos melhores lojistas e imobiliárias da região.</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-6 rounded-2xl editorial-shadow space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-on-surface text-sm">Polo Moveleiro</h4>
              <p className="text-[10px] text-outline font-medium uppercase tracking-wider">Móveis de Design</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-2xl editorial-shadow space-y-4 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-secondary" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-on-surface text-sm">Imobiliárias</h4>
              <p className="text-[10px] text-outline font-medium uppercase tracking-wider">Corretores Locais</p>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl text-center">
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Garantia Grami</p>
          <p className="text-on-surface text-sm font-medium">Todos os parceiros são verificados e seguem nosso padrão de excelência.</p>
        </div>
      </section>

      {/* Grami Assistant CTA */}
      <section className="mt-20">
        <div className="bg-primary-container rounded-[2rem] min-h-[400px] text-white relative overflow-hidden shadow-2xl flex flex-col">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <AnimatePresence mode="wait">
            {!isInlineChatActive ? (
              <motion.div 
                key="cta"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-8 md:p-12 relative z-10 max-w-2xl flex-1 flex flex-col justify-center"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-7 h-7" />
                  </div>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Inteligência Artificial</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-headline font-extrabold mb-4">
                  Dúvidas sobre Gravatá? Pergunte ao Grami.
                </h2>
                <p className="text-white/80 font-body text-lg mb-8 leading-relaxed">
                  Nosso assistente conhece cada bairro, cada estilo de móvel e as melhores oportunidades da cidade. Uma conversa rápida pode te economizar horas de busca.
                </p>
                <button 
                  onClick={() => setIsInlineChatActive(true)}
                  className="bg-white text-primary-container font-headline font-bold px-8 py-4 rounded-full shadow-lg hover:scale-105 transition-transform active:scale-95 flex items-center gap-2 w-fit"
                >
                  Começar Consultoria <Sparkles className="w-5 h-5" />
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="chat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="relative z-10 flex-1 flex flex-col h-[500px]"
              >
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bot className="w-6 h-6" />
                    <h3 className="font-headline font-bold">Grami Consultoria</h3>
                  </div>
                  <button 
                    onClick={() => setIsInlineChatActive(false)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <GramiChat isInline className="h-full" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
