import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Waves, Maximize, ZoomIn, ChevronRight, Ruler, ShieldCheck, ArrowRight, Loader2, Bath } from 'lucide-react';
import { motion } from 'motion/react';
import { useRefugios } from '../modules/housing/services/housingService';
import { useAmbientacoes } from '../modules/living/services/livingService';
import { useParceiro } from '../modules/marketplace/services/marketplaceService';
import { sugerirAmbientacaoParaRefugio } from '../modules/marketplace/services/nexoService';
import { AmbientacaoCard } from '../modules/living/components/AmbientacaoCard';
import { PonteButton } from '../modules/marketplace/components/PonteButton';
import { trackSponsorEvent } from '../modules/marketplace/services/sponsorService';

import { getUserSubscription } from '../services/subscriptionService';
import { UserSubscription } from '../core/types/grami.types';

export default function RefugioDetails() {
  const { id } = useParams();
  const { refugios, loading: loadingRefugios } = useRefugios();
  const { ambientacoes, loading: loadingAmbientacoes } = useAmbientacoes();
  const [vendorSubscription, setVendorSubscription] = React.useState<UserSubscription | null>(null);
  
  const refugio = refugios.find(p => p.id === id);
  const { parceiro, loading: loadingParceiro } = useParceiro(refugio?.vendor_id);

  // Fetch vendor subscription
  React.useEffect(() => {
    if (refugio?.vendor_id) {
      getUserSubscription(refugio.vendor_id).then(setVendorSubscription);
    }
  }, [refugio?.vendor_id]);

  const hasWhatsAppBridge = vendorSubscription?.permissoes.has_whatsapp_bridge ?? false; // Strict: only if true in subscription

  // Track impression
  React.useEffect(() => {
    if (refugio?.vendor_id) {
      trackSponsorEvent(refugio.vendor_id, 'impressao_busca', refugio.nome);
    }
  }, [refugio?.id]);

  if (loadingRefugios) {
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

  if (!refugio) return <div className="p-20 text-center">Refúgio não encontrado.</div>;

  const sugestoesAmbientacao = sugerirAmbientacaoParaRefugio(refugio, ambientacoes);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        {/* Image Gallery Section */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative group overflow-hidden rounded-[2.5rem] bg-surface-container-low aspect-[4/3] shadow-xl">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src={refugio.imagens[0]}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-6 left-6">
              <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-container shadow-sm">
                {refugio.tipo}
              </span>
            </div>
            <button className="absolute bottom-6 right-6 bg-white/90 p-3 rounded-full shadow-lg text-on-surface">
              <ZoomIn className="w-6 h-6" />
            </button>
          </div>
          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-4">
            {refugio.imagens.map((img, idx) => (
              <div key={idx} className={`rounded-2xl overflow-hidden aspect-square ${idx === 0 ? 'border-2 border-primary-container' : 'bg-surface-container'}`}>
                <img className="w-full h-full object-cover" src={img} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-5 flex flex-col">
          <nav className="flex items-center gap-2 text-on-surface-variant font-label text-[10px] uppercase tracking-widest mb-6">
            <Link to="/imoveis" className="hover:text-primary-container transition-colors">Refúgios</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary-container font-black">{refugio.subtipo}</span>
          </nav>
          
          <h2 className="font-headline font-black text-4xl md:text-5xl text-on-surface leading-tight tracking-tighter mb-4">
            {refugio.nome}
          </h2>
          <p className="text-on-surface-variant font-body text-lg mb-8 leading-relaxed">
            {refugio.descricao}
          </p>

          <div className="bg-surface-container-low p-8 rounded-[2rem] mb-8 border border-outline-variant/10">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-headline font-black text-5xl text-primary-container tracking-tighter">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(refugio.preco)}
              </span>
            </div>
            <p className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-6">
              Investimento para o seu refúgio
            </p>
            <div className="flex items-center gap-2 text-secondary bg-secondary/10 px-4 py-2 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Curadoria Grami Aprovada</span>
            </div>
          </div>

          {/* Attributes Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
              <Ruler className="text-primary-container w-5 h-5 mb-3" />
              <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Área Total</h4>
              <p className="font-headline font-black text-lg">{refugio.detalhes_tecnicos.metragem}m²</p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
              <Bed className="text-primary-container w-5 h-5 mb-3" />
              <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Quartos</h4>
              <p className="font-headline font-black text-lg">{refugio.detalhes_tecnicos.quartos} Dormitórios</p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
              <Bath className="text-primary-container w-5 h-5 mb-3" />
              <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Banheiros</h4>
              <p className="font-headline font-black text-lg">{refugio.detalhes_tecnicos.banheiros} Banheiros</p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10">
              <ShieldCheck className="text-primary-container w-5 h-5 mb-3" />
              <h4 className="font-label text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Escritura</h4>
              <p className="font-headline font-black text-lg">{refugio.detalhes_tecnicos.escritura ? 'Regularizada' : 'Em Processo'}</p>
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
          {parceiro && hasWhatsAppBridge && (
            <div className="space-y-3 mt-auto">
              <PonteButton 
                parceiroId={parceiro.id}
                refugioId={refugio.id}
                parceiroNome={parceiro.nome}
                contatoWhatsApp={parceiro.contato}
                itemNome={refugio.nome}
              />
            </div>
          )}
          {parceiro && !hasWhatsAppBridge && (
            <div className="bg-surface-container-high p-6 rounded-2xl text-center mt-auto border border-outline-variant/10">
              <p className="text-sm font-bold text-on-surface">Ponte Indisponível</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Este parceiro não possui integração ativa.</p>
            </div>
          )}
        </div>
      </div>

      {/* Nexo Section: Ambientação Sugerida */}
      {sugestoesAmbientacao.length > 0 && (
        <section className="mt-24 space-y-8">
          <div className="flex flex-col gap-2">
            <span className="text-primary-container font-black text-[10px] uppercase tracking-[0.2em]">O Nexo Grami</span>
            <h3 className="font-headline font-black text-3xl tracking-tighter">Complete seu Refúgio</h3>
            <p className="text-on-surface-variant font-body max-w-2xl">
              Baseado no clima e no estilo deste refúgio, nossa curadoria sugere estas ambientações para tornar seu lar ainda mais acolhedor.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sugestoesAmbientacao.slice(0, 4).map(item => (
              <AmbientacaoCard key={item.id} ambientacao={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
