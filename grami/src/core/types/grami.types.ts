// src/core/types/grami.types.ts

export type CategoriaAmbientacao = 'Mobilia' | 'Eletros' | 'Enxoval' | 'Decor' | 'Seguranca' | 'Outdoor';
export type TipoRefugio = 'Residencial' | 'Rural' | 'Comercial';
export type SubtipoRefugio = 'Chalé' | 'Bangalô' | 'Casa de Vila' | 'Terreno';
export type AutoridadeParceiro = 'Imobiliaria' | 'Corretor' | 'Lojista_Polo' | 'Artesao';
export type PlanoParceiro = 'Gratis_3d' | 'Express' | 'Hub_Sponsor_Ouro';
export type StatusPonte = 'Iniciada' | 'Concluida';
export type StatusCuradoria = 'Aprovado' | 'Pendente';

export interface Refugio {
  id: string;
  tipo: TipoRefugio;
  subtipo: SubtipoRefugio;
  localidade_id: string;
  detalhes_tecnicos: {
    metragem: number;
    escritura: boolean;
    quartos: number;
    suites: number;
    banheiros: number;
  };
  status_curadoria: StatusCuradoria;
  preco: number;
  descricao: string;
  imagens: string[];
  vendor_id: string;
  tagsClima: string[]; // ex: ['frio', 'serra', 'alto']
  nome: string;
}

export interface Ambientacao {
  id: string;
  categoria: CategoriaAmbientacao;
  especificacoes: {
    voltagem?: string;
    material?: string;
    estilo?: string;
    gramatura?: string;
  };
  contexto_uso: string[]; // ex: ['Inverno', 'Serra', 'Veraneio']
  vendor_id: string;
  nome: string;
  preco: number;
  imagens: string[];
  tagsUso: string[]; // ex: ['frio', 'conforto-termico']
}

export interface Parceiro {
  id: string;
  nome: string;
  autoridade: AutoridadeParceiro;
  selo_grami: boolean;
  plano_id: PlanoParceiro;
  contato: string;
  gatilhos?: {
    termo: string;
    status: 'aprovado' | 'pendente';
    cliques: number;
  }[];
  contextosAtivos?: string[];
  pitchCuradoria?: string;
}

export interface MetricaPatrocinio {
  id: string;
  sponsorId: string;
  tipoEvento: 'visualizacao_ia' | 'clique_ponte' | 'impressao_busca';
  timestamp: string;
  contexto?: string;
}

export interface TrendGravata {
  id: string;
  ultimaAtualizacao: string;
  topTermos: {
    termo: string;
    volume: number;
    crescimento: number;
  }[];
  sugestaoIA?: string;
}

export interface Ponte {
  id: string;
  consumidor_id: string;
  parceiro_id: string;
  origem_refugio_id?: string;
  status: StatusPonte;
  data_criacao: string;
}

export interface GeografiaLocal {
  id: string;
  bairro: string;
  caracteristica: string;
  clima_sugerido: string;
}

export interface UserSubscription {
  plano_slug: string;
  saldo_anuncios?: number; // Adicionado na raiz conforme solicitação do usuário
  periodicidade: {
    inicio: string;
    fim: string;
  };
  inventario: {
    total_creditos: number;
    creditos_utilizados: number;
    saldo_atual: number;
    saldo_anuncios?: number; // Adicionado conforme solicitação do usuário
  };
  permissoes: {
    prazo_anuncio_dias: number;
    max_fotos_por_anuncio: number;
    has_whatsapp_bridge: boolean;
    ai_priority_level: number;
    has_trends_access: boolean;
  };
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
  role: 'admin' | 'sponsor' | 'user';
  favorites: string[];
  subscription?: UserSubscription;
}
