// src/pages/SponsorDashboard.tsx

import React, { useState } from 'react';
import { 
  TrendingUp, 
  MessageSquare, 
  MousePointer2, 
  Map as MapIcon, 
  Zap, 
  ChevronRight, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ExternalLink,
  BarChart3,
  Bot,
  ShieldCheck
} from 'lucide-react';
import { auth, db, updateDoc, doc, onSnapshot } from '../firebase';
import { useSponsorMetrics, useTrends } from '../modules/marketplace/services/sponsorService';
import { Parceiro } from '../core/types/grami.types';
import { motion, AnimatePresence } from 'motion/react';

import { getUserSubscription } from '../services/subscriptionService';
import { UserSubscription } from '../core/types/grami.types';

import { useAuth } from '../context/AuthContext';

const SPONSOR_CONFIG: Record<number, { label: string; color: string; textColor: string; desc: string; escudo: React.ReactNode }> = {
  1: {
    label: 'Elite Bronze',
    color: '#CD7F32',
    textColor: 'text-[#78350F]',
    desc: 'Acesso ao Catálogo Oficial de Curadoria Grami',
    escudo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current drop-shadow-sm">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
      </svg>
    )
  },
  2: {
    label: 'Elite Prata',
    color: '#C0C0C0',
    textColor: 'text-[#4B5563]',
    desc: 'Visibilidade Expandida + Relatório de Calor (Trends Gravatá)',
    escudo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current drop-shadow-sm">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
      </svg>
    )
  },
  3: {
    label: 'Elite Ouro',
    color: '#D4AF37',
    textColor: 'text-[#854D0E]',
    desc: 'Prioridade Máxima na Ponte Consumidor-Parceiro + Sala VIP de Inteligência',
    escudo: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current drop-shadow-sm">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
        <path d="M12 3l7 3.11V11c0 4.52-2.98 8.69-7 9.92-4.02-1.23-7-5.4-7-9.92V6.11L12 3z" opacity="0.3" />
      </svg>
    )
  }
};

export default function SponsorDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'performance' | 'gatilhos' | 'trends'>('performance');
  const [newTrigger, setNewTrigger] = useState('');
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  
  React.useEffect(() => {
    if (!user?.uid) return;

    const path = `users/${user.uid}/config/subscription`;
    console.log("Grami Debug: Tentando ouvir caminho:", path);
    
    const unsubscribe = onSnapshot(doc(db, 'users', user.uid, 'config', 'subscription'), (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        console.log("Grami Debug: Dados recebidos do Firestore:", data);
        setSubscription(data as UserSubscription);
      } else {
        console.warn("Grami Debug: Documento não encontrado no caminho:", path);
      }
    }, (error) => {
      console.error("Grami Debug: Erro na comunicação Firestore:", error);
    });

    return () => unsubscribe();
  }, [user?.uid]);

  const hasQuota = (subscription?.saldo_anuncios ?? subscription?.inventario?.saldo_anuncios ?? subscription?.inventario?.saldo_atual ?? 0) > 0;

  // Mock sponsor data (in a real app, this would come from a useSponsor hook)
  const sponsor: Parceiro = {
    id: user?.uid || 'sponsor_1',
    nome: user?.displayName || 'Lojista de Gravatá',
    autoridade: 'Lojista_Polo',
    selo_grami: true,
    plano_id: 'Hub_Sponsor_Ouro',
    contato: '81 99999-9999',
    gatilhos: [
      { termo: 'Mesa de Jantar', status: 'aprovado', cliques: 156 },
      { termo: 'Madeira Maciça', status: 'aprovado', cliques: 89 },
      { termo: 'Rústico', status: 'aprovado', cliques: 210 },
      { termo: 'Sofá de Couro', status: 'pendente', cliques: 0 }
    ],
    contextosAtivos: ['Inverno', 'Serra', 'PoloMoveleiro'],
    pitchCuradoria: 'Tradição em móveis de Gravatá com design exclusivo e entrega rápida.'
  };

  const { metrics, loading: loadingMetrics } = useSponsorMetrics(sponsor.id);
  const { trends, loading: loadingTrends } = useTrends();

  const priorityLevel = subscription?.permissoes?.ai_priority_level ?? (sponsor.plano_id === 'Hub_Sponsor_Ouro' ? 3 : 1);
  const currentPlan = SPONSOR_CONFIG[priorityLevel] || SPONSOR_CONFIG[1];

  const pontesCount = metrics.filter(m => m.tipoEvento === 'clique_ponte').length;
  const iaActivationsCount = metrics.filter(m => m.tipoEvento === 'visualizacao_ia').length;
  const brandExposuresCount = metrics.filter(m => m.tipoEvento === 'impressao_busca').length;

  const handleAddTrigger = async () => {
    if (!newTrigger.trim()) return;
    // Implementation for adding trigger to Firestore
    setNewTrigger('');
    alert('Sugestão enviada para curadoria!');
  };

  const scrollToPrerrogativa = () => {
    setActiveTab('performance');
    setTimeout(() => {
      const element = document.getElementById('prerrogativa-sponsor');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <div className="px-6 space-y-8 mt-6 pb-20">
      {/* Header de Status */}
      <section className="flex flex-col lg:flex-row items-center justify-between bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant gap-6">
        {/* Identidade do Sponsor */}
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20 shrink-0">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt={sponsor.nome} 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            ) : (
              <Zap className="text-primary w-8 h-8" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-on-surface">{sponsor.nome}</h2>
              {sponsor.selo_grami && <CheckCircle2 className="w-4 h-4 text-primary" />}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full uppercase tracking-wider">
                {subscription?.plano_slug?.replace('_', ' ') || sponsor.plano_id.replace('_', ' ')}
              </span>
              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                <Clock className="w-3 h-3" /> Renovação em {subscription?.periodicidade?.fim ? new Date(subscription?.periodicidade?.fim).toLocaleDateString('pt-BR', { month: '2-digit', year: 'numeric' }) : '12/2026'}
              </span>
            </div>
          </div>
        </div>

        {/* Grid de Status e Poder (Mobile Optimized) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-1 lg:justify-center items-center gap-6 w-full lg:w-auto">
          {SPONSOR_CONFIG[priorityLevel] ? (
            <button 
              onClick={scrollToPrerrogativa}
              className="flex justify-center lg:justify-start group transition-transform active:scale-95"
            >
              <div className="flex items-center gap-3 bg-surface-container-high/50 px-5 py-3 rounded-2xl border border-outline-variant/10 shadow-sm hover:border-primary/40 hover:bg-surface-container-high transition-all">
                <div className="flex items-center gap-3" style={{ color: currentPlan.color }}>
                  <div className="flex items-center">
                    {currentPlan.escudo}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">
                      Status Premium
                    </span>
                    <span className="text-sm font-black text-on-surface tracking-tight">
                      {currentPlan.label}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ) : (
            <div className='w-[120px] h-[50px]' />
          )}

          {subscription && (
            <div className="flex flex-col items-center sm:items-end gap-1 min-w-[120px]">
              <p className="text-[10px] font-black uppercase tracking-widest text-outline/60">
                Poder de Anúncio
              </p>
              <div className="flex items-baseline gap-1">
                <span className={`text-3xl font-black tabular-nums ${hasQuota ? 'text-primary' : 'text-error'}`}>
                  {subscription?.saldo_anuncios ?? 0}
                </span>
                <span className="text-xs font-bold text-on-surface-variant/50">
                  / {subscription?.inventario?.total_creditos ?? '100'}
                </span>
              </div>
              <div className="w-full h-1 bg-surface-container-highest rounded-full mt-1 overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-500" 
                  style={{ width: `${Math.min(((subscription?.saldo_anuncios ?? 0) / 100) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Ações */}
        <div className="flex items-center justify-center lg:justify-end gap-4 w-full lg:w-auto">
          <button 
            disabled={!hasQuota}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              hasQuota 
                ? 'bg-primary text-white hover:bg-primary/90 shadow-lg' 
                : 'bg-surface-container-highest text-outline cursor-not-allowed'
            }`}
          >
            <Plus className="w-5 h-5" />
            Novo Refúgio
            {!hasQuota && subscription && <span className="text-[10px] ml-2 opacity-70">(Sem Créditos)</span>}
          </button>
          <button className="p-3 bg-surface-container-high rounded-full hover:bg-surface-container-highest transition-colors">
            <ExternalLink className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
      </section>
      
      {/* Sponsor Intelligence - Evolução Elite */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-[2.5rem] border border-outline-variant/30 shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <Bot className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Inteligência Grami</span>
              </div>
              <h3 className="text-2xl font-black text-on-surface tracking-tight">
                Status de Curadoria Elite
              </h3>
              <p className="text-sm text-on-surface-variant max-w-md">
                Sua marca está integrada ao ecossistema de Gravatá. A IA prioriza seus <span className="font-bold">Refúgios</span> e <span className="font-bold">Ambientações</span> em todas as buscas de alta intenção.
              </p>
            </div>
            
            {subscription?.permissoes?.ai_priority_level === 3 && (
              <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-2xl flex items-center gap-2 animate-pulse">
                <Zap className="w-4 h-4 text-primary fill-primary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-wider">
                  Sponsor Ouro: Prioridade Máxima na Ponte Consumidor-Parceiro
                </span>
              </div>
            )}
          </div>

          <div className="mt-8 h-[120px] w-full">
            <div className="flex items-end justify-between h-full gap-2 px-2">
              {/* Gráfico Simples de Consumo (Estado Derivado) */}
              {[12, 18, 15, 22, 10, 25, 14].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="relative w-full h-full flex items-end">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${(val / 30) * 100}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="w-full bg-primary/20 group-hover:bg-primary/40 rounded-t-lg transition-colors relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                    </motion.div>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black text-primary">
                      {val}
                    </div>
                  </div>
                  <span className="text-[8px] font-bold text-outline/40 uppercase tracking-tighter">
                    {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab', 'Dom'][i]}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-primary/40" />
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Consumo de Créditos (7d)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-on-surface p-8 rounded-[2.5rem] text-surface flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-all duration-700" />
          
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 bg-surface/10 rounded-2xl flex items-center justify-center">
              <TrendingUp className="text-primary w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-black tracking-tight">Nexo de Conversão</h4>
              <p className="text-xs text-surface/60 leading-relaxed mt-1">
                Sua <span className="text-primary font-bold">Curadoria</span> gerou um aumento de 24% no interesse por peças de madeira maciça esta semana em Gravatá.
              </p>
            </div>
          </div>

          <button className="w-full py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 relative z-10">
            Ver Insights de Elite
          </button>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="flex gap-2 bg-surface-container-low p-1 rounded-full border border-outline-variant">
        {(['performance', 'gatilhos', 'trends'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-full text-sm font-bold capitalize transition-all ${
              activeTab === tab 
                ? 'bg-primary text-white shadow-md' 
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {tab === 'performance' ? 'Desempenho' : tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'performance' && (
          <motion.div
            key="performance"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Termômetro de Sucesso */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 space-y-2">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MousePointer2 className="text-primary w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-on-surface">{pontesCount || 45}</p>
                <p className="text-sm font-bold text-on-surface-variant">Pontes Estabelecidas</p>
                <p className="text-xs text-primary font-medium">+12% em relação ao mês anterior</p>
              </div>

              <div className="bg-secondary/5 p-6 rounded-3xl border border-secondary/10 space-y-2">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-secondary w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-on-surface">{iaActivationsCount || 128}</p>
                <p className="text-sm font-bold text-on-surface-variant">Ativações da IA</p>
                <p className="text-xs text-secondary font-medium">Grami Assistant te recomendou</p>
              </div>

              <div className="bg-tertiary/5 p-6 rounded-3xl border border-tertiary/10 space-y-2">
                <div className="w-10 h-10 bg-tertiary/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-tertiary w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-on-surface">{brandExposuresCount || 1240}</p>
                <p className="text-sm font-bold text-on-surface-variant">Exposições de Marca</p>
                <p className="text-xs text-tertiary font-medium">Vitrines e buscas em Gravatá</p>
              </div>
            </div>

            {/* Looker Studio Embed Placeholder */}
            <div className="bg-surface-container-low rounded-[2rem] border border-outline-variant p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mx-auto">
                <BarChart3 className="text-outline w-8 h-8" />
              </div>
              <div className="max-w-xs mx-auto">
                <h3 className="font-bold text-on-surface">Relatório Detalhado</h3>
                <p className="text-sm text-on-surface-variant mt-1">Conectando ao Google Looker Studio para visualização de ROI em tempo real...</p>
              </div>
              <div className="h-48 bg-surface-container-high rounded-2xl animate-pulse flex items-center justify-center">
                <p className="text-xs font-mono text-outline">LOOKER_STUDIO_IFRAME_EMBED</p>
              </div>
            </div>

            {/* Ecossistema Sponsor - Sua Prerrogativa (Y) */}
            <div id="prerrogativa-sponsor" className="bg-surface-container-low rounded-[2rem] border border-outline-variant p-8 space-y-8 scroll-mt-10">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-on-surface tracking-tight">Sua Prerrogativa Sponsor</h3>
                <p className="text-sm text-on-surface-variant font-medium">Entenda a diferença entre seu Status de Elite e seu Saldo Consumível.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface-container-high/40 p-6 rounded-3xl border border-outline-variant/10 space-y-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Zap className="text-primary w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-black text-on-surface text-sm uppercase tracking-wider">Status de Elite (O Motor)</h4>
                    <p className="text-xs leading-relaxed text-on-surface-variant">
                      Representa sua categoria de relacionamento <span className="font-bold text-on-surface">({currentPlan.label})</span>. 
                      {currentPlan.desc}. É um benefício fixo do plano.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-high/40 p-6 rounded-3xl border border-outline-variant/10 space-y-4">
                  <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-secondary w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-black text-on-surface text-sm uppercase tracking-wider">Poder de Anúncio (O Combustível)</h4>
                    <p className="text-xs leading-relaxed text-on-surface-variant">
                      É o seu saldo de créditos para publicações. Cada novo <span className="italic">Refúgio</span> ou <span className="italic">Ambientação</span> consome 01 crédito.
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-high/40 p-6 rounded-3xl border border-outline-variant/10 space-y-4">
                  <div className="w-10 h-10 bg-tertiary/10 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="text-tertiary w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-black text-on-surface text-sm uppercase tracking-wider">Independência Técnica</h4>
                    <p className="text-xs leading-relaxed text-on-surface-variant">
                      O esgotamento do saldo suspende novas postagens, mas não altera sua prioridade de inteligência nem remove seu selo de autoridade.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'gatilhos' && (
          <motion.div
            key="gatilhos"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-on-surface">Gatilhos de Recomendação</h3>
                  <p className="text-xs text-on-surface-variant">Palavras que ativam sua marca no Grami Assistant</p>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newTrigger}
                    onChange={(e) => setNewTrigger(e.target.value)}
                    placeholder="Sugerir novo..."
                    className="bg-surface-container-high border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-primary"
                  />
                  <button 
                    onClick={handleAddTrigger}
                    className="p-2 bg-primary text-white rounded-full hover:bg-primary/90"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {sponsor.gatilhos?.map((g, idx) => (
                  <div 
                    key={idx} 
                    className={`px-4 py-2 rounded-2xl border flex items-center gap-2 transition-all ${
                      g.status === 'aprovado' 
                        ? 'bg-primary/5 border-primary/20' 
                        : 'bg-surface-container-high border-outline-variant opacity-60'
                    }`}
                  >
                    <span className="text-sm font-bold text-on-surface">{g.termo}</span>
                    {g.status === 'aprovado' ? (
                      <span className="text-[10px] font-black text-primary uppercase">🔥 {g.cliques}</span>
                    ) : (
                      <Clock className="w-3 h-3 text-outline" />
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-outline-variant space-y-4">
                <h4 className="text-sm font-bold text-on-surface">Contextos de Ambientação</h4>
                <div className="flex flex-wrap gap-2">
                  {['Inverno', 'Serra', 'Polo Moveleiro', 'Área Outdoor', 'Primeiro Aluguel'].map((ctx) => (
                    <button 
                      key={ctx}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        sponsor.contextosAtivos?.includes(ctx.replace(' ', ''))
                          ? 'bg-on-surface text-surface border-on-surface'
                          : 'bg-transparent text-on-surface-variant border-outline-variant hover:border-on-surface'
                      }`}
                    >
                      {ctx}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Seu Pitch de Curadoria</h4>
                <p className="text-sm italic text-on-surface-variant">"{sponsor.pitchCuradoria}"</p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'trends' && (
          <motion.div
            key="trends"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Relatório de Calor */}
            <div className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-error/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-error w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface">Calor de Buscas em Gravatá</h3>
                  <p className="text-xs text-on-surface-variant">O que a serra está desejando agora</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { termo: 'Adega de Parede', cresc: '+85%', hot: true },
                  { termo: 'Chalé para Semana Santa', cresc: '+120%', hot: true },
                  { termo: 'Iluminação Quente', cresc: '+40%', hot: false },
                  { termo: 'Mesa de Jantar Rústica', cresc: '+15%', hot: false }
                ].map((trend, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-surface-container-high rounded-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-on-surface">{trend.termo}</span>
                      {trend.hot && <span className="text-[10px] bg-error text-white px-2 py-0.5 rounded-full font-black uppercase">HOT</span>}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-black text-error">{trend.cresc}</span>
                      <button className="p-2 bg-surface-container-highest rounded-full hover:bg-primary hover:text-white transition-all">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-secondary/5 p-4 rounded-2xl border border-secondary/10 flex gap-4">
                <Bot className="w-6 h-6 text-secondary shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-secondary uppercase tracking-widest">Insight do Grami Assistant</h4>
                  <p className="text-sm text-on-surface-variant">
                    "A temperatura em Gravatá deve cair para 14°C no próximo fim de semana. Buscas por 'Ambientação de Inverno' cresceram. Considere ativar gatilhos de Eletros (Aquecedores) ou Enxoval (Edredons)."
                  </p>
                </div>
              </div>
            </div>

            {/* Mapa de Calor Placeholder */}
            <div className="bg-surface-container-low p-6 rounded-[2rem] border border-outline-variant space-y-4">
              <div className="flex items-center gap-3">
                <MapIcon className="text-primary w-5 h-5" />
                <h3 className="font-bold text-on-surface">Nexo Geográfico</h3>
              </div>
              <div className="h-40 bg-surface-container-high rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i13!2i4864!3i3128!2m3!1e0!2sm!3i420120488!3m8!2spt-BR!3sUS!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2')] bg-center bg-cover"></div>
                <div className="relative z-10 text-center">
                  <p className="text-xs font-bold text-on-surface">Alpes Suíços e Prado</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Principais origens de interesse</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
