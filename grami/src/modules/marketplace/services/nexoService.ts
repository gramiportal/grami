// src/modules/marketplace/services/nexoService.ts

import { Refugio, Ambientacao } from '../../../core/types/grami.types';

/**
 * O Nexo: Motor de integração que sugere Ambientações baseadas nas características do Refúgio.
 * Respeita a Regra da Anterioridade ao não importar componentes, apenas lógica de domínio.
 */
export const sugerirAmbientacaoParaRefugio = (
  refugio: Refugio, 
  todasAmbientacoes: Ambientacao[]
): Ambientacao[] => {
  
  // A lógica do Grami: 
  // 1. Se o refúgio tem tags de clima (ex: 'frio'), prioriza ambientações com tags de uso compatíveis.
  // 2. Se o refúgio é de um tipo específico (ex: 'Rural'), prioriza ambientações de 'Outdoor'.
  
  return todasAmbientacoes.filter(item => {
    // Verifica compatibilidade de tags (Nexo de Clima/Uso)
    const temTagCompativel = item.tagsUso.some(tag => refugio.tagsClima.includes(tag));
    
    // Verifica compatibilidade de contexto (Nexo de Tipo/Categoria)
    const isOutdoorForRural = refugio.tipo === 'Rural' && item.categoria === 'Outdoor';
    
    return temTagCompativel || isOutdoorForRural;
  });
};
