import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Waves, Maximize, ArrowRight, Heart, ShieldCheck } from 'lucide-react';
import { Property, Furniture } from '../types';
import { motion } from 'motion/react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-surface-container-lowest rounded-xl overflow-hidden editorial-shadow group transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-72 overflow-hidden">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {property.isHot && (
            <span className="bg-tertiary text-on-tertiary px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
              Hot Offer
            </span>
          )}
          {property.isNew && (
            <span className="bg-primary text-on-primary px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
              Novo
            </span>
          )}
          <span className="bg-secondary text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
            {property.status === 'sale' ? 'Venda' : 'Aluguel'}
          </span>
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full glass-cta flex items-center justify-center text-tertiary active:scale-90 transition-transform">
          <Heart className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-on-surface mb-1">{property.title}</h3>
          <p className="text-secondary text-sm flex items-center gap-1">
            <MapPin className="w-4 h-4" /> {property.location}
          </p>
        </div>
        
        <div className="flex justify-between items-center mb-6 py-4 border-y border-outline-variant/20">
          <div className="text-center">
            <span className="block text-xs uppercase text-outline font-bold tracking-widest mb-1">Área</span>
            <span className="text-on-surface font-bold">{property.area}m²</span>
          </div>
          <div className="text-center border-x border-outline-variant/20 px-4">
            <span className="block text-xs uppercase text-outline font-bold tracking-widest mb-1">Suítes</span>
            <span className="text-on-surface font-bold">{property.suites}</span>
          </div>
          <div className="text-center">
            <span className="block text-xs uppercase text-outline font-bold tracking-widest mb-1">Vagas</span>
            <span className="text-on-surface font-bold">{property.parking}</span>
          </div>
        </div>

        {/* Vendor Info */}
        <div className="flex items-center gap-2 mb-6 p-3 bg-surface-container-low rounded-xl">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
            {property.vendor.name.charAt(0)}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-on-surface">{property.vendor.name}</span>
              {property.vendor.verified && <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />}
            </div>
            <span className="text-[10px] text-outline font-medium uppercase tracking-wider">{property.vendor.type}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-outline font-bold uppercase tracking-widest">
              {property.status === 'sale' ? 'Preço' : 'Mensal'}
            </p>
            <p className="text-2xl font-extrabold text-primary">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price)}
            </p>
          </div>
          <Link 
            to={`/imoveis/${property.id}`}
            className="bg-primary-container text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-all active:scale-95"
          >
            Detalhes
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

interface FurnitureCardProps {
  furniture: Furniture;
}

export const FurnitureCard: React.FC<FurnitureCardProps> = ({ furniture }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="min-w-[200px] space-y-3 group"
    >
      <Link to={`/moveis/${furniture.id}`} className="block">
        <div className="aspect-square bg-surface-container rounded-2xl overflow-hidden relative">
          <img 
            src={furniture.images[0]} 
            alt={furniture.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          {furniture.originalPrice && (
            <div className="absolute top-3 left-3 bg-tertiary text-on-tertiary px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest">
              -{Math.round((1 - furniture.price / furniture.originalPrice) * 100)}% OFF
            </div>
          )}
        </div>
        <div className="mt-2">
          <div className="flex items-center justify-between mb-1">
            <p className="font-bold text-on-surface truncate flex-1">{furniture.name}</p>
            {furniture.vendor.verified && <ShieldCheck className="w-3 h-3 text-blue-500 ml-1" />}
          </div>
          <p className="text-[10px] text-outline font-bold uppercase tracking-widest mb-1">{furniture.vendor.name}</p>
          <div className="flex items-center gap-2">
            <p className="text-primary font-extrabold">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(furniture.price)}
            </p>
            {furniture.originalPrice && (
              <p className="text-outline text-xs line-through">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(furniture.originalPrice)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
