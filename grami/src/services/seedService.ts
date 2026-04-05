import { collection, doc, writeBatch, getDocs, query, limit, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { Refugio, Ambientacao, Parceiro, GeografiaLocal } from '../core/types/grami.types';

const PARCEIROS_SEED: Parceiro[] = [
  {
    id: 'p1',
    nome: 'Imobiliária Serra Azul',
    autoridade: 'Imobiliaria',
    selo_grami: true,
    plano_id: 'Hub_Sponsor_Ouro',
    contato: '81 99999-0001'
  },
  {
    id: 'p2',
    nome: 'Móveis do Polo',
    autoridade: 'Lojista_Polo',
    selo_grami: true,
    plano_id: 'Express',
    contato: '81 99999-0002'
  }
];

const GEOGRAFIA_SEED: GeografiaLocal[] = [
  {
    id: 'g1',
    bairro: 'Alpes Suíços',
    caracteristica: 'Clima de montanha, vista panorâmica',
    clima_sugerido: 'Frio/Serra'
  },
  {
    id: 'g2',
    bairro: 'Prado',
    caracteristica: 'Próximo ao centro, polo gastronômico',
    clima_sugerido: 'Urbano/Acolhedor'
  }
];

const REFUGIOS_SEED: Refugio[] = [
  {
    id: 'r1',
    nome: 'Chácara Mirante do Sol',
    tipo: 'Rural',
    subtipo: 'Casa de Vila',
    localidade_id: 'g1',
    detalhes_tecnicos: {
      metragem: 320,
      escritura: true,
      quartos: 4,
      suites: 2,
      banheiros: 3
    },
    status_curadoria: 'Aprovado',
    preco: 1250000,
    descricao: 'Exclusiva vila de luxo com piscina de borda infinita e vista panorâmica para as montanhas de Gravatá.',
    imagens: ['https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000'],
    vendor_id: 'p1',
    tagsClima: ['frio', 'serra', 'alto']
  },
  {
    id: 'r2',
    nome: 'Mansão das Colinas',
    tipo: 'Residencial',
    subtipo: 'Casa de Vila',
    localidade_id: 'g1',
    detalhes_tecnicos: {
      metragem: 450,
      escritura: true,
      quartos: 4,
      suites: 4,
      banheiros: 5
    },
    status_curadoria: 'Aprovado',
    preco: 2450000,
    descricao: 'Arquitetura moderna em pedra com amplos espaços integrados e acabamento de alto padrão.',
    imagens: ['https://images.unsplash.com/photo-1449156001533-cb39c7738370?auto=format&fit=crop&q=80&w=1000'],
    vendor_id: 'p1',
    tagsClima: ['serra', 'luxo']
  }
];

const AMBIENTACAO_SEED: Ambientacao[] = [
  {
    id: 'a1',
    nome: 'Sofá Curvo Velvet Gravatá',
    categoria: 'Mobilia',
    especificacoes: {
      material: 'Veludo & Carvalho',
      estilo: 'Moderno'
    },
    contexto_uso: ['Inverno', 'Serra'],
    vendor_id: 'p2',
    preco: 5890,
    imagens: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000'],
    tagsUso: ['conforto', 'frio']
  },
  {
    id: 'a2',
    nome: 'Adega Climatizada Sommelier',
    categoria: 'Eletros',
    especificacoes: {
      estilo: 'Tecnológico'
    },
    contexto_uso: ['Serra', 'Vinho'],
    vendor_id: 'p2',
    preco: 3200,
    imagens: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000'],
    tagsUso: ['clima', 'vinho']
  }
];

export async function seedGramiData() {
  const batch = writeBatch(db);

  // Check if already seeded to avoid duplicates (simple check)
  const refugiosRef = collection(db, 'refugios');
  const snapshot = await getDocs(query(refugiosRef, limit(1)));
  if (!snapshot.empty) {
    console.log('Database already has data. Skipping seed.');
    return;
  }

  // Seed Parceiros
  PARCEIROS_SEED.forEach(p => {
    const ref = doc(db, 'parceiros', p.id);
    batch.set(ref, p);
  });

  // Seed Geografia
  GEOGRAFIA_SEED.forEach(g => {
    const ref = doc(db, 'geografia_local', g.id);
    batch.set(ref, g);
  });

  // Seed Refugios
  REFUGIOS_SEED.forEach(r => {
    const ref = doc(db, 'refugios', r.id);
    batch.set(ref, r);
  });

  // Seed Ambientacoes
  AMBIENTACAO_SEED.forEach(a => {
    const ref = doc(db, 'ambientacoes', a.id);
    batch.set(ref, a);
  });

  await batch.commit();
  console.log('Grami Seed data successfully deployed!');
}
