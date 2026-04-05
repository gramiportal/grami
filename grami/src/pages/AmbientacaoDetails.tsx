import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Ruler, Package, ShieldCheck, ZoomIn, Settings, Loader2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useAmbientacoes } from '../modules/living/services/livingService';
import { useParceiro } from '../modules/marketplace/services/marketplaceService';
import { PonteButton } from '../modules/marketplace/components/PonteButton';
import { trackSponsorEvent } from '../modules/marketplace/services/sponsorService';

export default function AmbientacaoDetails() {
  const { id } = useParams();
  const { ambientacoes, loading: loadingAmbientacoes } = useAmbientacoes();
  const item = ambientacoes.find(f => f.id === id);
  const { parceiro, loading: loadingParceiro } = useParceiro(item?.vendor_id);

  // Track impression
  React.useEffect(() => {
    if (item?.vendor_id) {
      trackSponsorEvent(item.vendor_id, 'impressao_busca', item.nome);
    }
  }, [item?.id]);

  if (loadingAmbientacoes) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-7 aspect-[4/3] bg-surface-container-low rounded-[2.5rem]" />
          <div className="lg:col-span-5 space-y-6">
            <div className="h-4 w-1/4 bg-surface-container-low rounded-full" />
            <div className="h-12 w-3/4 bg-surface-container-low rounded-full" />
            <div className="h-24 w-full bg-surface-container-low rounded-[2rem]" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-24 bg-surface-container-low rounded-2xl" />
              <div className="h-24 bg-surface-container-low rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!item) return <div className="p-20 text-center">Item não encontrado.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Image Gallery Section */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative group overflow-hidden rounded-[2.5rem] bg-surface-container-low aspect-[4/3] shadow-xl">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={item.imagens[0]}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-container shadow-sm">
                {item.categoria}
              </span>
            </div>
            <button className="absolute bottom-6 right-6 bg-white/90 p-3 rounded-full shadow-lg text-on-surface">
              <ZoomIn className="w-6 h-6" />
            </button>
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            {item.imagens.map((img, idx) => (
              <div key={idx} className={`rounded-2xl overflow-hidden aspect-square ${idx === 0 ? 'border-2 border-primary-container' : 'bg-surface-container'}`}>
                <img className="w-full h-full object-cover" src={img} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-5 flex flex-col">
          <nav className="flex items-center gap-2 text-on-surface-variant font-label text-[10px] uppercase tracking-widest mb-6">
            <Link to="/moveis" className="hover:text-primary-container transition-colors">Ambientação</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary-container font-black uppercase">{item.categoria}</span>
          </nav>
          
          <h2 className="font-headline font-black text-4xl md:text-5xl text-on-surface leading-tight tracking-tighter mb-4">
            {item.nome}
          </h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {item.contexto_uso.map(tag => (
              <span key={tag} className="bg-surface-container-high px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                {tag}
              </span>
            ))}
          </div>

          <div className="bg-surface-container-low p-8 rounded-[2rem] mb-8 border border-outline-variant/10">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-headline font-black text-5xl text-primary-container tracking-tighter">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.preco)}
              </span>
            </div>
            <p className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-6">
              Investimento para o seu lar
            </p>
            <div className="flex items-center gap-2 text-secondary bg-secondary/10 px-4 py-2 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Qualidade Polo Moveleiro</span>
            </div>
          </div>

          {/* Attributes Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {item.especificacoes.material && (
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
                <Package className="text-primary-container w-5 h-5 mb-3" />
                <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Material</h4>
                <p className="font-headline font-black text-lg">{item.especificacoes.material}</p>
              </div>
            )}
            {item.especificacoes.estilo && (
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
                <Settings className="text-primary-container w-5 h-5 mb-3" />
                <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Estilo</h4>
                <p className="font-headline font-black text-lg">{item.especificacoes.estilo}</p>
              </div>
            )}
            {item.especificacoes.voltagem && (
              <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
                <Settings className="text-primary-container w-5 h-5 mb-3" />
                <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Voltagem</h4>
                <p className="font-headline font-black text-lg">{item.especificacoes.voltagem}</p>
              </div>
            )}
            <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
              <ShieldCheck className="text-primary-container w-5 h-5 mb-3" />
              <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Garantia</h4>
              <p className="font-headline font-black text-lg">1 Ano</p>
            </div>
          </div>

          {/* Vendor Info Section */}
          {parceiro && (
            <div className="bg-surface-container-lowest p-6 rounded-[1.5rem] border border-outline-variant/10 mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container font-black text-xl">
                  {parceiro.nome.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-on-surface">{parceiro.nome}</span>
                    {parceiro.selo_grami && <ShieldCheck className="w-4 h-4 text-primary-container" />}
                  </div>
                  <span className="text-[10px] text-outline font-bold uppercase tracking-widest">{parceiro.autoridade} Verificado</span>
                </div>
              </div>
              <div className="bg-primary-container/5 px-3 py-1 rounded-full">
                <span className="text-[9px] font-bold text-primary-container uppercase tracking-widest">Parceiro Grami</span>
              </div>
            </div>
          )}

          {/* CTAs */}
          {parceiro && (
            <div className="space-y-3 mt-auto">
              <PonteButton 
                parceiroId={parceiro.id}
                ambientacaoId={item.id}
                parceiroNome={parceiro.nome}
                contatoWhatsApp={parceiro.contato}
                itemNome={item.nome}
              />
            </div>
          )}
        </div>
      </div>

      {/* Curadoria Section */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center">
              <Info className="w-5 h-5 text-primary-container" />
            </div>
            <h3 className="font-headline font-black text-3xl tracking-tighter">Curadoria Grami</h3>
          </div>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Este item foi selecionado por nossa curadoria para compor o estilo de vida único de Gravatá. Unindo funcionalidade e estética, ele é essencial para transformar seu refúgio em um lar completo.
          </p>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Trabalhamos apenas com parceiros locais e especialistas que garantem a qualidade e a assistência técnica necessária para a região serrana.
          </p>
        </div>
        <div className="order-1 md:order-2 relative">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary-container/5 rounded-full z-0"></div>
          <img 
            className="relative z-10 w-full rounded-[2.5rem] shadow-2xl" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBETkb1FAj7dw4A6SlKrOa66zVi_VJrwVewswQKuoJyd2J8Pi6tcm_JDWuYEde7qYO0Nyz2BbSHyhIMuLn6IG1MZQ2TdvBLxrWKPgBVyRDoP2kf-fUSOP_UIihVlJSsfXXFwYpdhvMqKPpyyRQ70G8PIs7KRKaxY5Fmoc87a3RqC5pyxhZg5hvLq8HQJwHr6rlz237PFa5L3NxahaovRF5_fq4kGkHYI7gEZ1_3RrP85JqlPCiYODabANrF3CZTUqY2Y0roQ49uaXw"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}
