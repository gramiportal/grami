// src/modules/housing/components/RefugioCard.tsx

import React from 'react';
import { MapPin, Home, Bed, Bath, Maximize, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Refugio } from '../../../core/types/grami.types';

interface RefugioCardProps {
  refugio: Refugio;
}

/**
 * RefugioCard: Componente de exibição de um Refúgio (Imóvel).
 * Focado no espaço físico e localização em Gravatá.
 */
export function RefugioCard({ refugio }: RefugioCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-surface rounded-[2rem] overflow-hidden border border-outline-variant/10 hover:border-primary-container/30 transition-all hover:shadow-2xl hover:shadow-primary-container/5"
    >
      <Link to={`/refugio/${refugio.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <img 
          src={refugio.imagens[0]} 
          alt={refugio.nome}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-container shadow-sm">
            {refugio.tipo}
          </span>
          <span className="bg-primary-container/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
            {refugio.subtipo}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <span className="text-white font-headline font-bold flex items-center gap-2">
            Ver Detalhes <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-headline font-extrabold text-on-surface group-hover:text-primary-container transition-colors line-clamp-1">
              {refugio.nome}
            </h3>
            <div className="flex items-center gap-1 text-on-surface-variant mt-1">
              <MapPin className="w-3 h-3" />
              <span className="text-xs font-medium">{refugio.localidade_id}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-outline uppercase tracking-tighter">A partir de</span>
            <div className="text-xl font-headline font-black text-primary-container">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(refugio.preco)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-y border-outline-variant/10 my-4">
          <div className="flex flex-col items-center gap-1">
            <Bed className="w-4 h-4 text-outline" />
            <span className="text-[10px] font-bold text-on-surface-variant">{refugio.detalhes_tecnicos.quartos} Quartos</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath className="w-4 h-4 text-outline" />
            <span className="text-[10px] font-bold text-on-surface-variant">{refugio.detalhes_tecnicos.banheiros} Banheiros</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Maximize className="w-4 h-4 text-outline" />
            <span className="text-[10px] font-bold text-on-surface-variant">{refugio.detalhes_tecnicos.metragem}m²</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center border border-outline-variant/10 overflow-hidden">
               <Home className="w-4 h-4 text-primary-container" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Curadoria Grami</span>
          </div>
          <Link 
            to={`/refugio/${refugio.id}`}
            className="p-2 rounded-full bg-surface-container-low text-primary-container hover:bg-primary-container hover:text-white transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
