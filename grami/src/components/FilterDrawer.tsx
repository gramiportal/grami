import React from 'react';
import { useLocation } from 'react-router-dom';
import { X, RotateCcw, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useFilters } from '../context/FilterContext';

export function FilterDrawer() {
  const { pathname } = useLocation();
  const {
    isFilterDrawerOpen,
    setIsFilterDrawerOpen,
    refugioFilters,
    setRefugioFilters,
    ambientacaoFilters,
    setAmbientacaoFilters,
    resetRefugioFilters,
    resetAmbientacaoFilters
  } = useFilters();

  const isRefugioPage = pathname.includes('/refugios');
  const isAmbientacaoPage = pathname.includes('/ambientacoes');

  if (!isFilterDrawerOpen) return null;

  const handleClose = () => setIsFilterDrawerOpen(false);

  const toggleItem = (list: string[], item: string) => {
    return list.includes(item) ? list.filter(i => i !== item) : [...list, item];
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        {/* Drawer Content */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md bg-surface h-full shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-6 border-b border-outline-variant/20 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-on-surface">Filtros</h2>
              <p className="text-xs text-secondary font-medium uppercase tracking-widest">
                {isRefugioPage ? 'Refúgios em Gravatá' : 'Estilo de Vida & Ambientação'}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-surface-container-low rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-on-surface" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-10 no-scrollbar">
            {isRefugioPage && (
              <>
                {/* 1ª Ordem: Tipo de Refúgio */}
                <section className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Tipo de Refúgio</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'Residencial', label: 'Residencial' },
                      { id: 'Rural', label: 'Rural' },
                      { id: 'Comercial', label: 'Comercial' }
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setRefugioFilters(prev => ({ ...prev, type: toggleItem(prev.type, type.id) }))}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          refugioFilters.type.includes(type.id)
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-outline-variant/30 text-secondary'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* 2ª Ordem: Faixa de Preço */}
                <section className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Faixa de Preço</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Mínimo</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-secondary">R$</span>
                        <input
                          type="number"
                          value={refugioFilters.minPrice || ''}
                          onChange={(e) => setRefugioFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                          className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/20"
                          placeholder="0"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Máximo</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-secondary">R$</span>
                        <input
                          type="number"
                          value={refugioFilters.maxPrice || ''}
                          onChange={(e) => setRefugioFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                          className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/20"
                          placeholder="5.000.000"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2ª Ordem: Estruturais */}
                <section className="space-y-6">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Estrutura</h3>
                  
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-secondary block">Quartos</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map(n => (
                        <button
                          key={n}
                          onClick={() => setRefugioFilters(prev => ({ ...prev, bedrooms: prev.bedrooms === n ? null : n }))}
                          className={`w-10 h-10 rounded-lg text-xs font-bold transition-all ${
                            refugioFilters.bedrooms === n
                              ? 'bg-primary text-white'
                              : 'bg-surface-container-low text-secondary'
                          }`}
                        >
                          {n}+
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {isAmbientacaoPage && (
              <>
                {/* 1ª Ordem: Categorias de Ambientação */}
                <section className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Categorias</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'Mobilia', label: 'Móveis' },
                      { id: 'Eletros', label: 'Eletro' },
                      { id: 'Enxoval', label: 'Cama/Mesa/Banho' },
                      { id: 'Decor', label: 'Decoração' },
                      { id: 'Seguranca', label: 'Segurança' },
                      { id: 'Outdoor', label: 'Área Externa' }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setAmbientacaoFilters(prev => ({ ...prev, category: toggleItem(prev.category, cat.id) }))}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                          ambientacaoFilters.category.includes(cat.id)
                            ? 'border-primary bg-primary/5 text-primary'
                            : 'border-outline-variant/30 text-secondary'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </section>

                {/* 2ª Ordem: Comercial */}
                <section className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Preço</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Mínimo</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-secondary">R$</span>
                        <input
                          type="number"
                          value={ambientacaoFilters.minPrice || ''}
                          onChange={(e) => setAmbientacaoFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                          className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/20"
                          placeholder="0"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Máximo</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-secondary">R$</span>
                        <input
                          type="number"
                          value={ambientacaoFilters.maxPrice || ''}
                          onChange={(e) => setAmbientacaoFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                          className="w-full bg-surface-container-low border-none rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary/20"
                          placeholder="20.000"
                        />
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-outline-variant/20 bg-surface-container-lowest flex gap-4">
            <button
              onClick={isRefugioPage ? resetRefugioFilters : resetAmbientacaoFilters}
              className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl border border-outline-variant/30 text-secondary font-bold text-sm hover:bg-surface-container-low transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Limpar
            </button>
            <button
              onClick={handleClose}
              className="flex-[2] py-4 rounded-2xl bg-primary text-white font-bold text-sm shadow-lg active:scale-95 transition-transform"
            >
              Aplicar Filtros
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
