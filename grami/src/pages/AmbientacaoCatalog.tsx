import React from 'react';
import { AmbientacaoCard } from '../modules/living/components/AmbientacaoCard';
import { Search, Sofa, Refrigerator, Bed, Sparkles, ShieldCheck, Trees, ArrowRight, Loader2 } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { useAmbientacoes } from '../modules/living/services/livingService';
import { trackSponsorEvent } from '../modules/marketplace/services/sponsorService';

export default function AmbientacaoCatalog() {
  const { ambientacaoFilters, setAmbientacaoFilters } = useFilters();
  const [searchQuery, setSearchQuery] = React.useState('');
  const { ambientacoes, loading } = useAmbientacoes();

  const categories = [
    // ... categories ...
    { id: 'Mobilia', label: 'Móveis', icon: Sofa },
    { id: 'Eletros', label: 'Eletros', icon: Refrigerator },
    { id: 'Enxoval', label: 'Cama & Banho', icon: Bed },
    { id: 'Decor', label: 'Decoração', icon: Sparkles },
    { id: 'Seguranca', label: 'Segurança', icon: ShieldCheck },
    { id: 'Outdoor', label: 'Lazer', icon: Trees },
  ];

  const filteredAmbientacoes = ambientacoes.filter(f => {
    // ... filtering logic ...
    const matchesSearch = f.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         f.especificacoes.material?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = ambientacaoFilters.category.length === 0 || ambientacaoFilters.category.includes(f.categoria);
    const matchesPrice = f.preco >= ambientacaoFilters.minPrice && f.preco <= ambientacaoFilters.maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Track impressions
  React.useEffect(() => {
    if (!loading && filteredAmbientacoes.length > 0) {
      const uniqueVendors = Array.from(new Set(filteredAmbientacoes.map(f => f.vendor_id)));
      uniqueVendors.forEach(vendorId => {
        trackSponsorEvent(vendorId, 'impressao_busca', 'AmbientacaoCatalog');
      });
    }
  }, [loading, filteredAmbientacoes.length]);

  const toggleCategory = (catId: string) => {
    setAmbientacaoFilters(prev => ({
      ...prev,
      category: prev.category.includes(catId) 
        ? prev.category.filter(id => id !== catId) 
        : [...prev.category, catId]
    }));
  };

  return (
    <div className="pb-32">
      {/* Hero Section */}
      <section className="px-6 pt-6 overflow-hidden">
        <div className="relative w-full aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcLZ0i0mxLjtbRM1NtSngGUzPoEkumffhUhxlkm8RJP_tqM4VZBI7AQ3_4ZkKoWi-n-HWBcozgvCGZZeoO39rLKQWJH3WR5NOQpx-8LBnO9_yjBWxnpp4cXHz3OtLgnPSERfp1u8VrpM7_XbZvW5YTv7i_Kb5DtKwWnwhZgHQtXD3QSeEbFUGPi5eGydOMnBVuy-C_xW5ZqcQqWBMTV6lx07lDgeW8-df-ljYRRjXems9OHTojpfPKs0fLy5otQl-gn25AHFLNOtY"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
            <span className="font-label text-[10px] font-bold uppercase tracking-widest text-white/80 mb-2">Lifestyle Gravatá 2024</span>
            <h2 className="font-headline text-4xl md:text-5xl font-black text-white leading-tight tracking-tighter">Tudo para sua <br/> vida na serra.</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-surface-container-high rounded-full p-2 flex items-center shadow-inner mb-6">
          <div className="flex-1 px-4 flex items-center gap-2">
            <Search className="text-primary w-5 h-5" />
            <input 
              className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline italic" 
              placeholder="Buscar itens de ambientação..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Category Scroll */}
      <section className="mb-10">
        <div className="px-6 flex justify-between items-end mb-6">
          <h3 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight">Categorias</h3>
          <span className="font-label text-primary-container font-bold text-[11px] uppercase tracking-wider cursor-pointer hover:opacity-70 transition-opacity">Ver Tudo →</span>
        </div>
        <div className="flex gap-6 overflow-x-auto px-6 no-scrollbar">
          {categories.map((cat) => {
            const isActive = ambientacaoFilters.category.includes(cat.id);
            return (
              <button 
                key={cat.id} 
                onClick={() => toggleCategory(cat.id)}
                className="flex-shrink-0 flex flex-col items-center gap-3 group"
              >
                <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center transition-all active:scale-90 ${isActive ? 'bg-primary-container text-white shadow-xl shadow-primary-container/20' : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'}`}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <span className={`font-label text-[11px] font-bold uppercase tracking-widest ${isActive ? 'text-primary-container' : 'text-on-surface-variant'}`}>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-6 space-y-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-surface-container-low rounded-[2.5rem] h-[400px] animate-pulse flex flex-col p-6 gap-4">
                <div className="h-48 w-full bg-surface-container-high rounded-3xl" />
                <div className="h-8 w-3/4 bg-surface-container-high rounded-full" />
                <div className="h-4 w-1/2 bg-surface-container-high rounded-full" />
                <div className="mt-auto h-12 w-full bg-surface-container-high rounded-2xl" />
              </div>
            ))}
          </div>
        ) : filteredAmbientacoes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAmbientacoes.map((item) => (
              <AmbientacaoCard key={item.id} ambientacao={item} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-surface-container-low rounded-[3rem] border border-dashed border-outline-variant/30">
            <p className="text-on-surface-variant font-bold text-lg">Nenhuma ambientação encontrada com estes filtros.</p>
          </div>
        )}

        {/* Custom Project CTA */}
        <div className="bg-primary-container rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden shadow-2xl text-white">
          <div className="relative z-10 max-w-2xl">
            <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">Consultoria Especializada</span>
            <h3 className="font-headline text-3xl md:text-4xl font-black mb-4 tracking-tighter">Projetos de Ambientação?</h3>
            <p className="font-body text-lg text-white/80 mb-8 leading-relaxed">Nossa equipe em Gravatá realiza projetos exclusivos que unem o rústico ao contemporâneo para o seu refúgio. Do Polo Moveleiro direto para o seu lar.</p>
            <button className="flex items-center gap-3 bg-white text-primary-container px-8 py-4 rounded-full font-headline font-bold shadow-lg hover:scale-105 transition-transform active:scale-95">
              Falar com Especialista <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute -right-12 -bottom-12 opacity-10">
            <Sofa className="w-64 h-64" />
          </div>
        </div>
      </section>
    </div>
  );
}
