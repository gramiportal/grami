import { Refuge, AmbientationItem } from './types';

export const REFUGES: Refuge[] = [
  {
    id: '1',
    title: 'Chácara Mirante do Sol',
    location: 'Condomínio Fechado, Gravatá',
    price: 1250000,
    area: 320,
    bedrooms: 4,
    suites: 2,
    bathrooms: 3,
    parking: 4,
    type: 'farm',
    status: 'sale',
    isHot: true,
    furnished: true,
    petFriendly: true,
    vendor: { name: 'Imobiliária Serra Azul', type: 'imobiliaria', verified: true },
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBH0ueEVv2raMXFqn2SdWaYRKUfRIG7oTSBMd5qIP3y8gac5INu2qzm02soTbB-Ox3BHYqL3wNM7I-KBYJJgSwpGspIscg0LKkF7Q5gKz7RQezgLChBfCpRS6cICHwM6j9JnEQAZAZvO1tMmKkjzVX5Jq5wmBfmyb0x9QyBw3aEnBoIiXPlfSwwuersoSTS1HttS_2kjUX8c6WLg9620qTt80TX9Fj7uSskJUjaFt6UMUGbnVEM3KXDe867X0JxtLQDKEWBMajXAH8'],
    description: 'Exclusiva vila de luxo com piscina de borda infinita e vista panorâmica para as montanhas de Gravatá.',
    features: ['Piscina', 'Churrasqueira', 'Segurança 24h', 'Vista Panorâmica']
  },
  {
    id: '2',
    title: 'Mansão das Colinas',
    location: 'Bairro Alpes Suíços, Gravatá',
    price: 2450000,
    area: 450,
    bedrooms: 4,
    suites: 4,
    bathrooms: 5,
    parking: 3,
    type: 'house',
    status: 'sale',
    isHot: true,
    furnished: false,
    petFriendly: true,
    vendor: { name: 'Corretor João Silva', type: 'corretor', verified: true },
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDK0O2cpSijivbaQ-BP3p5EmqLE7cgqL_zbFMpbubLjKFVFuolPmpkMETBswP-SCRNpbmcEwK8X44l2lhHYJmlLDexca9RrJADhfFa2xFAchLfMNWHShNFUwb21WK0S7iQwvzjP0vndlQNkFYiAwvZWduHMqEle5f3wDYqWdV-2QMVAmvJ7c1737PqWrcy9rs6xkCEitQgOll3lBoArY6unqh2Rt5j2eAvpzKO5_qc7kAu6TNYraiBzhR4x4CiAx9G3-xkpxLwfDEA'],
    description: 'Arquitetura moderna em pedra com amplos espaços integrados e acabamento de alto padrão.',
    features: ['Suítes Master', 'Adega', 'Home Cinema', 'Piscina Aquecida']
  },
  {
    id: '3',
    title: 'Villa Aurora',
    location: 'Condomínio Raiz da Serra',
    price: 890000,
    area: 220,
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parking: 2,
    type: 'house',
    status: 'sale',
    isNew: true,
    furnished: true,
    petFriendly: true,
    vendor: { name: 'Imobiliária Serra Azul', type: 'imobiliaria', verified: true },
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBgQvDqZ2wh5HJ0PG3kI76Z-VRaTAUAlzQlUokmcEaZa62-EQ3qbtGnmEhx53B2em1doeMJ0dQd9Ri41Qq65A5FygsvaLAuzFHt8JeZ1b3HUMW0De6qcZQ8FRFo56K6RnAt_zQdFtbSBvZEbh9PO2nzCQPZ5MGu-_EytDcsKHnVJzoT7aOKnZ8CUY0Ijw0t82BQNnAXtXA5-oYGy7n3PHHonxOj3V7hmznAtRnBTchATxTjFSVXRlXCsnWUq-8P93zlfC5o2zCCwNE'],
    description: 'Casa de campo contemporânea com deck de madeira e grandes aberturas em vidro.',
    features: ['Deck', 'Jardim', 'Lareira', 'Cozinha Gourmet']
  },
  {
    id: '4',
    title: 'Chácara Bela Vista',
    location: 'Área Rural, Gravatá',
    price: 5500,
    area: 1200,
    bedrooms: 5,
    suites: 3,
    bathrooms: 4,
    parking: 6,
    type: 'farm',
    status: 'rent',
    furnished: true,
    petFriendly: true,
    vendor: { name: 'Corretor João Silva', type: 'corretor', verified: true },
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuA3Y3TBt_qdB_JxHn8Eder4Qm04GvBd-yPdgXcIxc6mef2Zyd8TXDioBrDpHL01MZrV6iVIQ9UKsm7wUKh_9km_fw1jwra9fFqXhd0TedF-S1gdAlyhTu_iEhFP-HbLf_nzXs3GCuc3qUDyrmajkmjy6wvJdicEWyiD1eiL6-4V0XEr6oyrmpyV9VGPIAd3nciQ32bnTQ_dbWsU3yq7j2Q6OskjHFqftoAdEJR8jQKGQDlhudX9zki5ObayZdHt28nVL38xk_6Gk7Q'],
    description: 'Refúgio rústico chic com telhado de barro e jardim tropical exuberante.',
    features: ['Pomar', 'Casa de Hóspedes', 'Espaço Zen', 'Campo de Futebol']
  }
];

// Alias for backward compatibility
export const PROPERTIES = REFUGES;

export const AMBIENTATION: AmbientationItem[] = [
  {
    id: 'f1',
    name: 'Sofá Curvo Velvet Gravatá',
    category: 'furniture',
    price: 5890,
    originalPrice: 6930,
    installments: 10,
    description: 'Design assinado com acabamento premium em veludo italiano. A peça central perfeita para sua casa de campo.',
    dimensions: '240cm x 95cm x 85cm',
    material: 'Veludo & Carvalho',
    style: 'modern',
    vendor: { name: 'Móveis do Polo', type: 'polo_moveleiro', verified: true },
    color: 'Verde Esmeralda',
    warranty: '2 Anos Estrutural',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuChNVAVAUdTKOeTPjvVC8bcCNFiTwXGprXYVQGcef92KfdfhUt18BbrVb1hGQtnjdRAHzmrOk9kSp3V9Q44-QTkHWJYR3z7CntAzPhTtmNbB_O3qoIYCjOSM0OghRGqjBgM4dUw-hls2gKWOfyvwZu7hpFPpKwlrw9CXX_GRYxY0ED9gYC6lPWIbxDlbZ3VJtA6PWzYFuN_TRIdQKrXVKkNLrIkpdjR4WMhOUBY9wfvdGFO3xV6q1yDh9CqB8kPNQEaMTJ8Xh5cZBE'],
  },
  {
    id: 'f2',
    name: 'Poltrona Nórdica',
    category: 'furniture',
    price: 2400,
    description: 'Poltrona de estilo escandinavo com pés em carvalho e estofado em tecido cinza.',
    dimensions: '80cm x 85cm x 90cm',
    material: 'Tecido & Carvalho',
    style: 'nordic',
    vendor: { name: 'Loja Design Serra', type: 'loja', verified: true },
    color: 'Cinza',
    warranty: '1 Ano',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAoRM62bYv5ZUYb9MuNWfCYTeJrQj6RBDcKdvaYGTI4lSFrxi2eEduaolfy02YahGOb5GeuwaVk61n5uwb2mO-D4bfpmw4reM3rKmifKhFiamdCeNmMoZ1ImJ1Xav3X63ILYD_CNWey3bwb3Doh-tiPDosEm7MHmqGRIGaL2M91Y2yDmh2Rjp8353ar8XSmyL9xGvU_08NFK-9YFeOv9Nptm3UoJYz23ReeKyXUtiGJicDMlEpygRv0RkJyUuiRRkDLXHOs9GNbp2w'],
  },
  {
    id: 'e1',
    name: 'Adega Climatizada Sommelier',
    category: 'appliances',
    price: 3200,
    description: 'Essencial para o clima de Gravatá. Mantém seus vinhos na temperatura ideal para as noites frias da serra.',
    vendor: { name: 'Eletro Serra', type: 'loja', verified: true },
    warranty: '1 Ano',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAWwJPNYb8kBvAdZoTfVeLcWPpaimuzMgiOD_DuEfFPqV8LUFI14FeWxCwDV8bKfmkQTmrHeGQGiU-8tSCuTT954VnZQcw67ABk_7_3CxawdAhgzSia9iyM5lffexSi4BZo13uVDJIy6EwpF4JccEpGM27ktveQZBMvdz5JN77z7yKwSSzlkFAp0PEt8lpctmCty4kKtQKyyR9YvfUWuE8XNPCWkJXNBvsJHP0PzZGjNeNcglZ3A7PHQRPOODdf5fdOBFAcFyJyXe4'],
    specs: { 'Capacidade': '24 Garrafas', 'Tecnologia': 'Compressor Silencioso' }
  },
  {
    id: 's1',
    name: 'Kit Segurança Inteligente 360',
    category: 'security',
    price: 1850,
    description: 'Monitore seu refúgio de qualquer lugar. Ideal para proprietários que residem em outras cidades.',
    vendor: { name: 'Gravatá Tech', type: 'tecnico', verified: true },
    warranty: '2 Anos',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDCzNP_W5dAoxbciShx0fHg8Yf-fJeM8i_GTUTLGXVanyFzWIF3SJa4RZ7TfLY7rqxxtnSKUG4E025PwDEG25TLQ9DVPJ_nSBF5Y9ZgKX9Mlj7vSiytqCccKT656D43KTsjFb7gYe-CmF_XXbECP4vO89TZS22bWf7b-kHwAXaHSDhtBCPTDcAGKW8MvMNen_demx_gXXstWK9wk6hEdev9sYw1UuDR4UGEb9ASrT3DqRD-jFeHVI4Mg-cxhESzdLhea3xifn9Xzss'],
    specs: { 'Resolução': '4K HDR', 'Conexão': 'Wi-Fi 6' }
  },
  {
    id: 'b1',
    name: 'Jogo de Cama Algodão Egípcio',
    category: 'bed_bath',
    price: 890,
    description: 'Conforto térmico absoluto para as noites de 15°C em Gravatá. Toque macio e durabilidade.',
    vendor: { name: 'Enxovais da Serra', type: 'loja', verified: true },
    material: 'Algodão Egípcio 600 Fios',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBgQvDqZ2wh5HJ0PG3kI76Z-VRaTAUAlzQlUokmcEaZa62-EQ3qbtGnmEhx53B2em1doeMJ0dQd9Ri41Qq65A5FygsvaLAuzFHt8JeZ1b3HUMW0De6qcZQ8FRFo56K6RnAt_zQdFtbSBvZEbh9PO2nzCQPZ5MGu-_EytDcsKHnVJzoT7aOKnZ8CUY0Ijw0t82BQNnAXtXA5-oYGy7n3PHHonxOj3V7hmznAtRnBTchATxTjFSVXRlXCsnWUq-8P93zlfC5o2zCCwNE'],
  }
];

// Alias for backward compatibility
export const FURNITURE = AMBIENTATION;
