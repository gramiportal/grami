import React from 'react';
import { RefugioCard } from '../modules/housing/components/RefugioCard';
import { Search, Loader2 } from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { useRefugios } from '../modules/housing/services/housingService';
import { trackSponsorEvent } from '../modules/marketplace/services/sponsorService';

export default function RefugioCatalog() {
  const { refugioFilters, setRefugioFilters, setIsFilterDrawerOpen } = useFilters();
  const [searchQuery, setSearchQuery] = React.useState('');
  const { refugios, loading } = useRefugios();

  const filteredRefugios = refugios.filter(p => {
    // ... filtering logic ...
    const matchesSearch = p.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.localidade_id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = refugioFilters.type.length === 0 || refugioFilters.type.includes(p.tipo);
    const matchesBedrooms = refugioFilters.bedrooms === null || p.detalhes_tecnicos.quartos >= refugioFilters.bedrooms;
    const matchesSuites = refugioFilters.suites === null || p.detalhes_tecnicos.suites >= refugioFilters.suites;
    const matchesPrice = p.preco >= refugioFilters.minPrice && p.preco <= refugioFilters.maxPrice;

    return matchesSearch && matchesType && matchesBedrooms && matchesSuites && matchesPrice;
  });

  // Track impressions
  React.useEffect(() => {
    if (!loading && filteredRefugios.length > 0) {
      const uniqueVendors = Array.from(new Set(filteredRefugios.map(r => r.vendor_id)));
      uniqueVendors.forEach(vendorId => {
        trackSponsorEvent(vendorId, 'impressao_busca', 'RefugioCatalog');
      });
    }
  }, [loading, filteredRefugios.length]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Search & Filter Section */}
      <section className="mb-12">
        <div className="bg-surface-container-high rounded-full p-2 flex items-center shadow-inner mb-6">
          <div className="flex-1 px-4 flex items-center gap-2">
            <Search className="text-primary w-5 h-5" />
            <input 
              className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline italic" 
              placeholder="Buscar refúgios em Gravatá..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold transition-all active:scale-95">
            Buscar
          </button>
        </div>
        
        {/* Chips for Fast Filtering */}
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setIsFilterDrawerOpen(true)}
            className="bg-surface-variant text-on-surface-variant px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap hover:bg-surface-container-highest transition-colors"
          >
            Filtros Avançados
          </button>
        </div>
      </section>

      {/* Catalog Header */}
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-on-background tracking-tight">Refúgios Exclusivos</h2>
        <p className="text-on-surface-variant text-xs uppercase tracking-widest font-bold">
          {loading ? 'Carregando...' : `${filteredRefugios.length} Resultados`}
        </p>
      </div>

      {/* Refuge List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="bg-surface-container-low rounded-[2.5rem] h-[450px] animate-pulse flex flex-col p-6 gap-4">
              <div className="h-64 w-full bg-surface-container-high rounded-3xl" />
              <div className="h-8 w-3/4 bg-surface-container-high rounded-full" />
              <div className="h-4 w-1/2 bg-surface-container-high rounded-full" />
              <div className="mt-auto h-12 w-full bg-surface-container-high rounded-2xl" />
            </div>
          ))}
        </div>
      ) : filteredRefugios.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRefugios.map(refugio => (
            <RefugioCard key={refugio.id} refugio={refugio} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-surface-container-low rounded-[3rem] border border-dashed border-outline-variant/30">
          <p className="text-on-surface-variant font-bold text-lg">Nenhum refúgio encontrado com estes filtros.</p>
          <button 
            onClick={() => {
              // Reset filters logic could go here
            }}
            className="mt-4 text-primary font-bold underline"
          >
            Limpar todos os filtros
          </button>
        </div>
      )}

      {/* Featured Section */}
      <section className="mt-20 flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
          <span className="bg-primary-container/20 text-primary-container px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-widest">Oportunidade Única</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tighter leading-tight">Viver no topo da Serra nunca foi tão elegante.</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">Descubra nossa curadoria de lotes e chácaras com vistas panorâmicas para o Vale do Ipojuca. Invista onde o clima europeu encontra a alma pernambucana.</p>
          <div className="pt-4">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">Ver Lançamentos</button>
          </div>
        </div>
        <div className="flex-1 w-full relative">
          <img 
            className="w-full h-[450px] object-cover rounded-2xl shadow-2xl" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA203oVyJd4AMl9wVQSOeLGud1xYz7z45hG2NYf_bQKaWl9eYvBFrI5gehelEd9kJLhoZ_Y89dhBm59ecM_KEB-OoKSYiri2CjiWtYZuu3vQ-ABTxBnZKhvbaRIXGzf5sv61xa4C4axwdzhSUnUfImqmunBv9gopXMvHGm3rahybs0DpT3UnJXLppU9faCvopgMAK7F15oD3cclpgnDtw4920J5Yhg99t5PQA1kaaBzn_Su4y9D6dnfyJNZhFt0V8mQpuMZQbQt0kw"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 bg-surface p-8 rounded-xl shadow-xl max-w-xs border border-outline-variant/10">
            <p className="text-4xl font-extrabold text-primary mb-2">+120</p>
            <p className="text-sm text-on-surface-variant font-bold leading-tight">Famílias encontraram o refúgio perfeito este ano em Gravatá.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
