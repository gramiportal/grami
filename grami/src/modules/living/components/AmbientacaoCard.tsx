// src/modules/living/components/AmbientacaoCard.tsx

import React from 'react';
import { Sofa, ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Ambientacao } from '../../../core/types/grami.types';

interface AmbientacaoCardProps {
  ambientacao: Ambientacao;
}

/**
 * AmbientacaoCard: Componente de exibição de um item de Ambientação (Móvel/Eletro).
 * Tudo o que preenche o refúgio.
 */
export function AmbientacaoCard({ ambientacao }: AmbientacaoCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group bg-surface rounded-[2.5rem] overflow-hidden border border-outline-variant/10 hover:border-primary-container/30 transition-all hover:shadow-2xl hover:shadow-primary-container/5"
    >
      <Link to={`/ambientacao/${ambientacao.id}`} className="block relative aspect-square overflow-hidden">
        <img 
          src={ambientacao.imagens[0]} 
          alt={ambientacao.nome}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary-container shadow-sm">
            {ambientacao.categoria}
          </span>
        </div>
        <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-all">
          <Heart className="w-4 h-4" />
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <span className="text-white font-headline font-bold flex items-center gap-2">
            Ver Detalhes <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-headline font-extrabold text-on-surface group-hover:text-primary-container transition-colors line-clamp-1">
            {ambientacao.nome}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Polo Moveleiro</span>
            <div className="w-1 h-1 rounded-full bg-outline-variant/50"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Curadoria Grami</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-outline uppercase tracking-tighter">Investimento</span>
            <div className="text-xl font-headline font-black text-primary-container">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(ambientacao.preco)}
            </div>
          </div>
          <Link 
            to={`/ambientacao/${ambientacao.id}`}
            className="w-12 h-12 rounded-2xl bg-surface-container-low text-primary-container flex items-center justify-center hover:bg-primary-container hover:text-white transition-all shadow-sm"
          >
            <ShoppingBag className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
